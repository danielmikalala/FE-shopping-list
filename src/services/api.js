const API_URL = 'http://localhost:3001';

export const fetchUsers = async () => {
  const response = await fetch(`${API_URL}/users`);
  return response.json();
};

export const fetchLists = async () => {
  const response = await fetch(`${API_URL}/lists`);
  return response.json();
};

export const transformUsersData = (usersData) => {
  return usersData.map(user => ({
    id: user.id,
    name: user.name,
    email: user.email
  }));
};

export const transformListsData = (listsData, usersData) => {
  return listsData.map(list => {
    const owner = usersData.find(u => u.id === list.ownerId);
    
    if (!owner) {
      console.warn(`Owner with id ${list.ownerId} not found for list ${list.name}`);
      return null;
    }
    
    const membersList = [
      { id: list.ownerId, name: owner.name, email: owner.email },
      ...list.members.map(memberId => {
        const member = usersData.find(u => u.id === memberId);
        if (!member) {
          console.warn(`Member with id ${memberId} not found`);
          return null;
        }
        return { id: member.id, name: member.name, email: member.email };
      }).filter(m => m !== null)
    ];
    
    const uniqueMembers = membersList.filter((member, index, self) =>
      index === self.findIndex(m => m.id === member.id)
    );
    
    return {
      id: list.id,
      name: list.name,
      ownerId: list.ownerId,
      archived: list.isArchived,
      items: list.items.map(item => ({
        id: item.id,
        name: item.name,
        completed: item.isChecked
      })),
      members: uniqueMembers
    };
  }).filter(list => list !== null);
};

// Transform list from UI format to DB format
const transformListToDb = (list) => {
  return {
    name: list.name,
    ownerId: list.ownerId,
    isArchived: list.archived,
    members: list.members
      .filter(m => m.id !== list.ownerId)
      .map(m => m.id),
    items: list.items.map(item => ({
      id: item.id,
      name: item.name,
      isChecked: item.completed
    }))
  };
};

// CREATE - Add new list
export const createList = async (name, ownerId) => {
  const newList = {
    name: name,
    ownerId: ownerId,
    members: [],
    items: [],
    isArchived: false
  };
  
  const response = await fetch(`${API_URL}/lists`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newList)
  });
  return response.json();
};

// UPDATE - Update existing list
export const updateList = async (list) => {
  const dbList = transformListToDb(list);
  const response = await fetch(`${API_URL}/lists/${list.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(dbList)
  });
  return response.json();
};

// PATCH - Partial update
export const patchList = async (listId, updates) => {
  const response = await fetch(`${API_URL}/lists/${listId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates)
  });
  return response.json();
};

// DELETE - Remove list
export const deleteList = async (listId) => {
  const response = await fetch(`${API_URL}/lists/${listId}`, {
    method: 'DELETE'
  });
  return response.ok;
};
