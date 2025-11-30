import { createList, patchList, deleteList as deleteListApi } from '../services/api';

export const useListActions = (lists, setLists, currentUser, selectedListId, setSelectedListId, showArchived, canViewList) => {
  const addList = async (name) => {
    if (!name || !currentUser) return;

    try {
      const createdList = await createList(name, currentUser.id);
      
      const newList = {
        id: createdList.id,
        name: createdList.name,
        ownerId: createdList.ownerId,
        archived: createdList.isArchived,
        items: [],
        members: [
          {
            id: currentUser.id,
            name: currentUser.name,
            email: currentUser.email,
          },
        ],
      };
      
      setLists((prev) => [newList, ...prev]);
      setSelectedListId(newList.id);
    } catch (error) {
      console.error('Error creating list:', error);
      alert('Failed to create list. Please try again.');
    }
  };

  const toggleArchive = async (id) => {
    const list = lists.find((l) => l.id === id);
    if (!list) return;
    if (list.ownerId !== (currentUser && currentUser.id)) {
      alert("Only the list owner can archive/unarchive this list.");
      return;
    }

    const newArchivedState = !list.archived;

    try {
      await patchList(id, { isArchived: newArchivedState });
      
      setLists((prev) =>
        prev.map((l) => (l.id === id ? { ...l, archived: newArchivedState } : l))
      );
      
      if (!showArchived && selectedListId === id) {
        const next = lists.find(
          (l) => l.id !== id && !l.archived && canViewList(l)
        );
        setSelectedListId(next ? next.id : null);
      }
    } catch (error) {
      console.error('Error toggling archive:', error);
      alert('Failed to update list. Please try again.');
    }
  };

  const renameList = async (id, newName) => {
    const list = lists.find((l) => l.id === id);
    if (!list) return false;
    if (list.ownerId !== (currentUser && currentUser.id)) {
      alert("Only the list owner can rename this list.");
      return false;
    }

    try {
      await patchList(id, { name: newName });
      
      setLists((prev) =>
        prev.map((l) => (l.id === id ? { ...l, name: newName } : l))
      );
      return true;
    } catch (error) {
      console.error('Error renaming list:', error);
      alert('Failed to rename list. Please try again.');
      return false;
    }
  };

  const deleteList = async (id) => {
    const list = lists.find((l) => l.id === id);
    if (!list) return;
    if (list.ownerId !== (currentUser && currentUser.id)) {
      alert("Only the list owner can delete this list.");
      return;
    }
    if (!window.confirm(`Delete list "${list.name}"? This cannot be undone.`))
      return;

    try {
      await deleteListApi(id);
      
      const newLists = lists.filter((l) => l.id !== id);
      setLists(newLists);
      
      if (selectedListId === id) {
        const nextVisible = newLists.find(
          (l) => canViewList(l) && (showArchived || !l.archived)
        );
        setSelectedListId(nextVisible ? nextVisible.id : null);
      }
    } catch (error) {
      console.error('Error deleting list:', error);
      alert('Failed to delete list. Please try again.');
    }
  };

  const leaveList = async (listId) => {
    const list = lists.find((l) => l.id === listId);
    if (!list) return;
    if (!currentUser) return;
    if (list.ownerId === currentUser.id) {
      alert(
        "Owner cannot leave the list. Transfer ownership or delete the list."
      );
      return;
    }
    if (!window.confirm("Leave this shopping list?")) return;

    try {
      const updatedMembers = list.members
        .filter((m) => m.id !== currentUser.id)
        .map(m => m.id);
      
      await patchList(listId, { 
        members: updatedMembers.filter(id => id !== list.ownerId)
      });
      
      setLists((prev) =>
        prev.map((l) =>
          l.id === listId
            ? { ...l, members: l.members.filter((m) => m.id !== currentUser.id) }
            : l
        )
      );
      
      const remaining = lists.filter(
        (l) => l.members.some((m) => m.id === currentUser.id) && l.id !== listId
      );
      if (remaining.length > 0) setSelectedListId(remaining[0].id);
      else setSelectedListId(null);
    } catch (error) {
      console.error('Error leaving list:', error);
      alert('Failed to leave list. Please try again.');
    }
  };

  return {
    addList,
    toggleArchive,
    renameList,
    deleteList,
    leaveList
  };
};
