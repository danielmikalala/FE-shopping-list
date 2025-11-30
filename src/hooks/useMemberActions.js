import { patchList } from '../services/api';

export const useMemberActions = (lists, setLists, users, currentUser) => {
  const addMember = async (selectedList, email) => {
    const list = lists.find((l) => l.id === selectedList.id);
    if (!list) return { success: false, error: "List not found." };
    
    if (list.ownerId !== (currentUser && currentUser.id)) {
      return { success: false, error: "Only the list owner can add members." };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { success: false, error: "Please enter a valid email address." };
    }

    const newUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (!newUser) {
      return { success: false, error: "User not found." };
    }

    if (list.members.some((m) => m.id === newUser.id)) {
      return { success: false, error: "User is already a member of this list." };
    }

    try {
      const updatedMembers = [
        ...list.members.filter(m => m.id !== list.ownerId).map(m => m.id),
        newUser.id
      ];

      await patchList(list.id, { members: updatedMembers });

      setLists((prev) =>
        prev.map((l) => {
          if (l.id === selectedList.id) {
            return {
              ...l,
              members: [
                ...l.members,
                { id: newUser.id, name: newUser.name, email: newUser.email },
              ],
            };
          }
          return l;
        })
      );

      return { success: true };
    } catch (error) {
      console.error('Error adding member:', error);
      return { success: false, error: "Failed to add member. Please try again." };
    }
  };

  const removeMember = async (listId, memberId) => {
    const list = lists.find((l) => l.id === listId);
    if (!list) return;
    if (list.ownerId !== (currentUser && currentUser.id)) {
      alert("Only the list owner can remove members.");
      return;
    }
    if (!window.confirm("Remove member from list?")) return;

    try {
      const updatedMembers = list.members
        .filter((m) => m.id !== memberId && m.id !== list.ownerId)
        .map(m => m.id);

      await patchList(listId, { members: updatedMembers });

      setLists((prev) =>
        prev.map((l) =>
          l.id === listId
            ? { ...l, members: l.members.filter((m) => m.id !== memberId) }
            : l
        )
      );
    } catch (error) {
      console.error('Error removing member:', error);
      alert('Failed to remove member. Please try again.');
    }
  };

  return {
    addMember,
    removeMember
  };
};
