import { FiEdit2, FiArchive, FiTrash2, FiX } from 'react-icons/fi';

const ListHeader = ({
  list,
  isCreator,
  onRename,
  onToggleArchive,
  onDelete,
  showEditListModal,
  editingListName,
  setEditingListName,
  saveEditList,
  onCloseEditList,
}) => {
	if (!list) return null;
	return (
		<header className="page-header">
			<div>
				<h1 className="page-title">{list.name}</h1>
			</div>
			{isCreator && (
				<div className="header-actions">
					<button
						onClick={() => onRename(list.id)}
						className="btn btn-white btn-rename"
					>
						<FiEdit2 style={{ marginRight: 6 }} /> Rename
					</button>
					<button
						onClick={() => onToggleArchive(list.id)}
						className="btn btn-white btn-archive"
					>
						<FiArchive style={{ marginRight: 6 }} />{' '}
						{list.archived ? 'Unarchive' : 'Archive'}
					</button>
					<button
						onClick={() => onDelete(list.id)}
						className="btn btn-white btn-delete-list"
					>
						<FiTrash2 style={{ marginRight: 6 }} /> Delete
					</button>
				</div>
			)}

			{showEditListModal && (
				<div
					className="modal-overlay modal-overlay-high"
					onClick={onCloseEditList}
				>
					<div className="modal" onClick={(e) => e.stopPropagation()}>
						<div className="modal-header">
							<h3 className="modal-title">Rename List</h3>
							<button onClick={onCloseEditList} className="modal-close-btn">
								<FiX />
							</button>
						</div>
						<form onSubmit={saveEditList}>
							<div className="modal-form-group">
								<label className="modal-label">Name</label>
								<input
									type="text"
									placeholder="Enter list name..."
									value={editingListName}
									onChange={(e) => setEditingListName(e.target.value)}
									autoFocus
									className="modal-input"
								/>
							</div>
							<div className="modal-actions">
								<button
									type="button"
									onClick={onCloseEditList}
									className="modal-btn-cancel"
								>
									Cancel
								</button>
								<button type="submit" className="modal-btn-confirm">
									Save
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</header>
	);
};

export default ListHeader;
