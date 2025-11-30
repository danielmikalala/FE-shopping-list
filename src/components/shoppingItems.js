import { FaShoppingCart } from 'react-icons/fa';
import { FiPlus, FiX, FiCheck, FiEdit2, FiTrash2 } from 'react-icons/fi';

const ShoppingItems = ({
	selectedList,
	isCreator,
	openAddItemModal,
	showAddItemModal,
	closeAddItemModal,
	addItem,
	newItemName,
	setNewItemName,
	showEditItemModal,
	closeEditItemModal,
	saveEditItem,
	editingModalItemName,
	setEditingModalItemName,
	toggleItem,
	editItem,
	removeItem,
}) => {
	return (
		<section className="section">
			<div className="section-header">
				<h2 className="section-title">
					<FaShoppingCart className="section-icon" /> Shopping Items
				</h2>
				<button type="button" onClick={openAddItemModal} className="btn btn-blue">
					<FiPlus style={{ marginRight: 6 }} /> Add Item
				</button>
			</div>

			{showAddItemModal && (
				<div className="modal-overlay" onClick={closeAddItemModal}>
					<div className="modal" onClick={(e) => e.stopPropagation()}>
						<div className="modal-header">
							<h3 className="modal-title">Add Item</h3>
							<button onClick={closeAddItemModal} className="modal-close-btn">
								<FiX />
							</button>
						</div>
						<form onSubmit={addItem}>
							<div className="modal-form-group">
								<label className="modal-label">Name</label>
								<input
									type="text"
									placeholder="Enter item name..."
									value={newItemName}
									onChange={(e) => setNewItemName(e.target.value)}
									autoFocus
									className="modal-input"
								/>
							</div>
							<div className="modal-actions">
								<button type="button" onClick={closeAddItemModal} className="modal-btn-cancel">
									Cancel
								</button>
								<button type="submit" className="modal-btn-confirm">
									Confirm
								</button>
							</div>
						</form>
					</div>
				</div>
			)}

			{showEditItemModal && (
				<div className="modal-overlay" onClick={closeEditItemModal}>
					<div className="modal" onClick={(e) => e.stopPropagation()}>
						<div className="modal-header">
							<h3 className="modal-title">Edit Item</h3>
							<button onClick={closeEditItemModal} className="modal-close-btn">
								<FiX />
							</button>
						</div>
						<form onSubmit={saveEditItem}>
							<div className="modal-form-group">
								<label className="modal-label">Name</label>
								<input
									type="text"
									placeholder="Enter item name..."
									value={editingModalItemName}
									onChange={(e) => setEditingModalItemName(e.target.value)}
									autoFocus
									className="modal-input"
								/>
							</div>
							<div className="modal-actions">
								<button type="button" onClick={closeEditItemModal} className="modal-btn-cancel">
									Cancel
								</button>
								<button type="submit" className="modal-btn-confirm">
									Confirm
								</button>
							</div>
						</form>
					</div>
				</div>
			)}

			<div>
				{selectedList && selectedList.items.length === 0 ? (
					<div
						className="empty-state"
						style={{ textAlign: 'center', padding: '40px 0', fontSize: '16px' }}
					>
						This list doesn't have any items yet!
					</div>
				) : (
					<>
						{selectedList && selectedList.items.filter((i) => !i.completed).length > 0 && (
							<>
								<h3 className="items-section-title">To Buy</h3>
								{selectedList.items
									.filter((i) => !i.completed)
									.map((it) => (
										<div
											key={it.id}
											className="item-row"
											onClick={(e) => {
												if (e.target.closest && (e.target.closest('.item-actions') || e.target.closest('input')))
													return;
												toggleItem(it.id);
											}}
										>
											<label className="checkbox">
												<input
													type="checkbox"
													checked={it.completed}
													onChange={(e) => {
														e.stopPropagation();
														toggleItem(it.id);
													}}
													aria-label={it.name}
												/>
												<span className="custom-check" aria-hidden="true">
													<FiCheck />
												</span>
												<span>{it.name}</span>
											</label>
											<div className="item-actions">
												<button
													className="icon-btn edit"
													onClick={(e) => {
														e.stopPropagation();
														editItem(selectedList.id, it.id);
													}}
													aria-label={`Edit ${it.name}`}
													title="Edit"
												>
													<FiEdit2 />
												</button>
												{selectedList && isCreator && (
													<button
														className="icon-btn delete"
														onClick={(e) => {
															e.stopPropagation();
															removeItem(selectedList.id, it.id);
														}}
														aria-label={`Remove ${it.name}`}
														title="Delete"
													>
														<FiTrash2 />
													</button>
												)}
											</div>
										</div>
									))}
							</>
						)}
						{selectedList && selectedList.items.filter((i) => i.completed).length > 0 && (
							<>
								<h3 className="items-section-title-completed">Completed</h3>
								{selectedList.items
									.filter((i) => i.completed)
									.map((it) => (
										<div
											key={it.id}
											className="item-row completed"
											onClick={(e) => {
												if (e.target.closest && (e.target.closest('.item-actions') || e.target.closest('input')))
													return;
												toggleItem(it.id);
											}}
										>
											<label className="checkbox">
												<input
													type="checkbox"
													checked={it.completed}
													onChange={(e) => {
														e.stopPropagation();
														toggleItem(it.id);
													}}
													aria-label={it.name}
												/>
												<span className="custom-check" aria-hidden="true">
													<FiCheck />
												</span>
												<span className="item-text-completed">{it.name}</span>
											</label>
											<div className="item-actions">
												<button
													className="icon-btn edit"
													onClick={(e) => {
														e.stopPropagation();
														editItem(selectedList.id, it.id);
													}}
													aria-label={`Edit ${it.name}`}
													title="Edit"
												>
													<FiEdit2 />
												</button>
												{selectedList && isCreator && (
													<button
														className="icon-btn delete"
														onClick={(e) => {
															e.stopPropagation();
															removeItem(selectedList.id, it.id);
														}}
														aria-label={`Remove ${it.name}`}
														title="Delete"
													>
														<FiTrash2 />
													</button>
												)}
											</div>
										</div>
									))}
							</>
						)}
					</>
				)}
			</div>
		</section>
	);
};

export default ShoppingItems;
