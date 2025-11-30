import React, { useState } from "react";
import "../styles/dashboard.css";
import MemberList from "../components/memberList";
import ShoppingItems from "../components/shoppingItems";
import ListHeader from "../components/listHeader";
import Sidebar from "../components/sidebar";
import { useDashboard } from "../hooks/useDashboard";
import { useListActions } from "../hooks/useListActions";
import { useMemberActions } from "../hooks/useMemberActions";
import { useItemActions } from "../hooks/useItemActions";

const Dashboard = () => {
  const {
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
    canViewList
  } = useDashboard();

  const { addList, toggleArchive, renameList, deleteList, leaveList } = useListActions(
    lists,
    setLists,
    currentUser,
    selectedListId,
    setSelectedListId,
    showArchived,
    canViewList
  );

  const { addMember, removeMember } = useMemberActions(
    lists,
    setLists,
    users,
    currentUser
  );

  const { addItem, toggleItem, editItem, removeItem, canEditItem } = useItemActions(
    lists,
    setLists,
    currentUser
  );

  // Modal states
  const [newListName, setNewListName] = useState("");
  const [newItemName, setNewItemName] = useState("");
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [showEditItemModal, setShowEditItemModal] = useState(false);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [showAddListModal, setShowAddListModal] = useState(false);
  const [editingModalItemId, setEditingModalItemId] = useState(null);
  const [editingModalItemName, setEditingModalItemName] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [addMemberError, setAddMemberError] = useState("");
  const [showEditListModal, setShowEditListModal] = useState(false);
  const [editingListName, setEditingListName] = useState("");

  // Event handlers
  const handleLoginChange = (e) => {
    const id = e.target.value;
    const user = users.find((u) => u.id === id) || null;
    setCurrentUser(user);
  };

  const handleAddList = (e) => {
    e && e.preventDefault();
    const name = newListName.trim();
    if (!name) return;
    addList(name);
    setNewListName("");
    setShowAddListModal(false);
  };

  const handleRenameList = (id) => {
    const list = lists.find((l) => l.id === id);
    if (!list) return;
    if (list.ownerId !== (currentUser && currentUser.id)) {
      alert("Only the list owner can rename this list.");
      return;
    }
    setEditingListName(list.name);
    setShowEditListModal(true);
  };

  const handleSaveEditList = (e) => {
    e.preventDefault();
    if (!selectedList) return;
    const name = editingListName.trim();
    if (!name) return;
    renameList(selectedList.id, name);
    setEditingListName("");
    setShowEditListModal(false);
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    setAddMemberError("");

    const email = newMemberEmail.trim();
    if (!email) {
      setAddMemberError("Please enter an email address.");
      return;
    }

    const result = await addMember(selectedList, email);
    if (result.success) {
      setNewMemberEmail("");
      setAddMemberError("");
      setShowAddMemberModal(false);
    } else {
      setAddMemberError(result.error);
    }
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    const name = newItemName.trim();
    if (!name) return;
    addItem(selectedList, name);
    setNewItemName("");
    setShowAddItemModal(false);
  };

  const handleEditItem = (listId, itemId) => {
    if (!canEditItem(listId)) {
      alert("Only list members can edit items.");
      return;
    }
    const list = lists.find((l) => l.id === listId);
    if (!list) return;
    const item = list.items.find((it) => it.id === itemId);
    if (!item) return;
    setEditingModalItemId(itemId);
    setEditingModalItemName(item.name);
    setShowEditItemModal(true);
  };

  const handleSaveEditItem = (e) => {
    e.preventDefault();
    if (!selectedList) return;
    const name = editingModalItemName.trim();
    if (!name) return;
    editItem(selectedList, editingModalItemId, name);
    setEditingModalItemId(null);
    setEditingModalItemName("");
    setShowEditItemModal(false);
  };

  const openAddItemModal = () => {
    setShowAddItemModal(true);
    setNewItemName("");
  };

  const closeAddItemModal = () => {
    setShowAddItemModal(false);
    setNewItemName("");
  };

  const closeEditItemModal = () => {
    setShowEditItemModal(false);
    setEditingModalItemId(null);
    setEditingModalItemName("");
  };

  const openAddMemberModal = () => {
    setShowAddMemberModal(true);
    setNewMemberEmail("");
    setAddMemberError("");
  };

  const closeAddMemberModal = () => {
    setShowAddMemberModal(false);
    setNewMemberEmail("");
    setAddMemberError("");
  };

  const openAddListModal = () => {
    setShowAddListModal(true);
    setNewListName("");
  };

  const closeAddListModal = () => {
    setShowAddListModal(false);
    setNewListName("");
  };

  const closeEditListModal = () => {
    setShowEditListModal(false);
    setEditingListName("");
  };

  return (
    <div className="app-container">
      <Sidebar
        users={users}
        currentUser={currentUser}
        onUserChange={handleLoginChange}
        onNewList={openAddListModal}
        onToggleArchived={() => setShowArchived(!showArchived)}
        showArchived={showArchived}
        visibleLists={visibleLists}
        selectedListId={selectedListId}
        onSelectList={setSelectedListId}
        showAddListModal={showAddListModal}
        onCloseAddList={closeAddListModal}
        addList={handleAddList}
        newListName={newListName}
        setNewListName={setNewListName}
      />

      <main className="main-content">
        {!visibleList || !selectedListId ? (
          <div className="welcome-container">
            <h1 className="welcome-title">Welcome to Shopping Lists</h1>
            <p className="welcome-text">
              Create a new list or join an existing one to get started.
            </p>
          </div>
        ) : (
          <>
            <ListHeader
              list={visibleList}
              isCreator={isCreator(visibleList)}
              onRename={handleRenameList}
              onToggleArchive={toggleArchive}
              onDelete={deleteList}
              showEditListModal={showEditListModal}
              editingListName={editingListName}
              setEditingListName={setEditingListName}
              saveEditList={handleSaveEditList}
              onCloseEditList={closeEditListModal}
            />

            <MemberList
              list={selectedList}
              isCreator={isCreator(selectedList)}
              isMember={isMember(selectedList)}
              onAddMemberClick={openAddMemberModal}
              onLeaveList={() => leaveList(selectedList.id)}
              showAddMemberModal={showAddMemberModal}
              onCloseAddMember={closeAddMemberModal}
              onSubmitAddMember={handleAddMember}
              newMemberEmail={newMemberEmail}
              onChangeNewMemberEmail={(val) => {
                setNewMemberEmail(val);
                setAddMemberError("");
              }}
              addMemberError={addMemberError}
              onRemoveMember={(memberId) => removeMember(selectedList.id, memberId)}
            />

            <ShoppingItems
              selectedList={selectedList}
              isCreator={isCreator(selectedList)}
              openAddItemModal={openAddItemModal}
              showAddItemModal={showAddItemModal}
              closeAddItemModal={closeAddItemModal}
              addItem={handleAddItem}
              newItemName={newItemName}
              setNewItemName={setNewItemName}
              showEditItemModal={showEditItemModal}
              closeEditItemModal={closeEditItemModal}
              saveEditItem={handleSaveEditItem}
              editingModalItemName={editingModalItemName}
              setEditingModalItemName={setEditingModalItemName}
              toggleItem={(itemId) => toggleItem(selectedList, itemId)}
              editItem={handleEditItem}
              removeItem={removeItem}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
