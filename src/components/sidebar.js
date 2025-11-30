import { FaListAlt } from 'react-icons/fa';
import { FiEye, FiEyeOff, FiX } from 'react-icons/fi';

const Sidebar = ({
	users,
	currentUser,
	onUserChange,
	onNewList,
	onToggleArchived,
	showArchived,
	visibleLists,
	selectedListId,
	onSelectList,
	showAddListModal,
	onCloseAddList,
	addList,
	newListName,
	setNewListName,
}) => {
	return (
		<aside className="sidebar">
			<div className="sidebar-header">
				<span className="sidebar-header-icon">🛒</span>
				<h2 className="sidebar-title">Shopping Lists</h2>
			</div>

			<div className="user-select-wrapper">
				<label className="user-select-label">Logged in as:</label>
				<select
					value={currentUser ? currentUser.id : ''}
					onChange={onUserChange}
					className="user-select"
				>
					{users.map((u) => (
						<option key={u.id} value={u.id}>{u.name}</option>
					))}
				</select>
			</div>

			<div className="btn-spacing-bottom">
				<button type="button" onClick={onNewList} className="btn btn-primary">
					<FaListAlt style={{ fontSize: 16 }} />
					New List
				</button>
			</div>

			<div className="btn-spacing-bottom-lg">
				<button
					onClick={onToggleArchived}
					aria-label={showArchived ? 'Hide archived lists' : 'Show archived lists'}
					className="btn btn-secondary"
				>
					{showArchived ? <FiEyeOff /> : <FiEye />}
					{showArchived ? 'Hide Archived' : 'Show Archived'}
				</button>
			</div>

			<div className="divider" />

			<nav>
				{visibleLists.length === 0 && (
					<div className="empty-state">No lists</div>
				)}
				{visibleLists.map((l) => (
					<div
						key={l.id}
						onClick={() => onSelectList(l.id)}
						className={`list-item ${selectedListId === l.id ? 'active' : ''}`}
					>
						<div className="list-item-title">{l.name}</div>
						<small className="list-item-meta">
							{l.items.length} items · {l.members.length} members
						</small>
					</div>
				))}
			</nav>

			{showAddListModal && (
				<div
					className="modal-overlay modal-overlay-high"
					onClick={onCloseAddList}
				>
					<div className="modal" onClick={(e) => e.stopPropagation()}>
						<div className="modal-header">
							<h3 className="modal-title">New List</h3>
							<button onClick={onCloseAddList} className="modal-close-btn">
								<FiX />
							</button>
						</div>

						<form onSubmit={addList}>
							<div className="modal-form-group">
								<label className="modal-label">Name</label>
								<input
									type="text"
									placeholder="Enter list name..."
									value={newListName}
									onChange={(e) => setNewListName(e.target.value)}
									autoFocus
									className="modal-input"
								/>
							</div>

							<div className="modal-actions">
								<button
									type="button"
									onClick={onCloseAddList}
									className="modal-btn-cancel"
								>
									Cancel
								</button>
								<button type="submit" className="modal-btn-confirm">
									Create
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</aside>
	);
};

export default Sidebar;
