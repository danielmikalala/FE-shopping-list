import { updateList } from '../services/api';

export const useItemActions = (lists, setLists, currentUser) => {
  const addItem = async (selectedList, itemName) => {
    if (!selectedList || !itemName) return;
    
    const newItem = { id: `item_${Date.now()}`, name: itemName, completed: false };
    
    try {
      const updatedList = {
        ...selectedList,
        items: [...selectedList.items, newItem]
      };

      // Update on server
      await updateList(updatedList);

      // Update local state
      setLists((prev) =>
        prev.map((l) =>
          l.id === selectedList.id ? updatedList : l
        )
      );
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Failed to add item. Please try again.');
    }
  };

  const toggleItem = async (selectedList, itemId) => {
    if (!selectedList) return;
    
    try {
      const updatedList = {
        ...selectedList,
        items: selectedList.items.map((it) =>
          it.id === itemId ? { ...it, completed: !it.completed } : it
        )
      };

      // Update on server
      await updateList(updatedList);

      // Update local state
      setLists((prev) =>
        prev.map((l) =>
          l.id === selectedList.id ? updatedList : l
        )
      );
    } catch (error) {
      console.error('Error toggling item:', error);
      alert('Failed to update item. Please try again.');
    }
  };

  const editItem = async (selectedList, itemId, newName) => {
    if (!selectedList || !newName) return;
    
    try {
      const updatedList = {
        ...selectedList,
        items: selectedList.items.map((it) =>
          it.id === itemId ? { ...it, name: newName } : it
        )
      };

      // Update on server
      await updateList(updatedList);

      // Update local state
      setLists((prev) =>
        prev.map((l) =>
          l.id === selectedList.id ? updatedList : l
        )
      );
    } catch (error) {
      console.error('Error editing item:', error);
      alert('Failed to edit item. Please try again.');
    }
  };

  const removeItem = async (listId, itemId) => {
    const list = lists.find((l) => l.id === listId);
    if (!list) return;
    const isOwner = list.ownerId === (currentUser && currentUser.id);
    if (!isOwner) {
      alert("Only the list owner can remove items.");
      return;
    }
    if (!window.confirm("Remove this item?")) return;

    try {
      const updatedList = {
        ...list,
        items: list.items.filter((it) => it.id !== itemId)
      };

      // Update on server
      await updateList(updatedList);

      // Update local state
      setLists((prev) =>
        prev.map((l) =>
          l.id === listId ? updatedList : l
        )
      );
    } catch (error) {
      console.error('Error removing item:', error);
      alert('Failed to remove item. Please try again.');
    }
  };

  const canEditItem = (listId) => {
    const list = lists.find((l) => l.id === listId);
    if (!list) return false;
    return list.members.some((m) => m.id === (currentUser && currentUser.id));
  };

  return {
    addItem,
    toggleItem,
    editItem,
    removeItem,
    canEditItem
  };
};
