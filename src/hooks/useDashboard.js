import { useState, useEffect } from 'react';
import { fetchUsers, fetchLists, transformUsersData, transformListsData } from '../services/api';

export const useDashboard = () => {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [lists, setLists] = useState([]);
  const [selectedListId, setSelectedListId] = useState(null);
  const [showArchived, setShowArchived] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [usersData, listsData] = await Promise.all([
          fetchUsers(),
          fetchLists()
        ]);
        
        console.log('Fetched users:', usersData);
        console.log('Fetched lists:', listsData);
        
        const transformedUsers = transformUsersData(usersData);
        const transformedLists = transformListsData(listsData, usersData);
        
        console.log('Transformed users:', transformedUsers);
        
        setUsers(transformedUsers);
        setLists(transformedLists);
        
        const adminUser = transformedUsers.find(u => u.id === "a075");
        setCurrentUser(adminUser || transformedUsers[0]);
        
        if (transformedLists.length > 0) {
          setSelectedListId(transformedLists[0].id);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setError(error.message);
        alert(`Failed to load data from server: ${error.message}\n\nMake sure json-server is running on port 3001.\nRun: npm run server`);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  // When current user changes, select their first visible list
  useEffect(() => {
    if (!currentUser || lists.length === 0) return;
    
    const userLists = lists.filter(list => 
      list.ownerId === currentUser.id || 
      list.members.some(m => m.id === currentUser.id)
    ).filter(list => !list.archived);
    
    if (userLists.length > 0) {
      setSelectedListId(userLists[0].id);
    } else {
      setSelectedListId(null);
    }
  }, [currentUser, lists]);

  const selectedList = lists.find((l) => l.id === selectedListId) || null;

  const isCreator = (list) =>
    !!list && !!currentUser && list.ownerId === currentUser.id;
  
  const isMember = (list) =>
    !!list &&
    Array.isArray(list.members) &&
    !!currentUser &&
    list.members.some((m) => m.id === currentUser.id);
  
  const canViewList = (list) => !!list && (isCreator(list) || isMember(list));

  const visibleList =
    selectedList && canViewList(selectedList) ? selectedList : null;

  const visibleLists = lists.filter(
    (l) => canViewList(l) && (showArchived ? true : !l.archived)
  );

  return {
    users,
    currentUser,
    setCurrentUser,
    lists,
    setLists,
    selectedListId,
    setSelectedListId,
    selectedList,
    showArchived,
    setShowArchived,
    visibleList,
    visibleLists,
    isCreator,
    isMember,
    canViewList,
    loading,
    error
  };
};
