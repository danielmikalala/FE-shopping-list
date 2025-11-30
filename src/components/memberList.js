import React from 'react';
import { FaUsers } from 'react-icons/fa';
import { FiPlus, FiLogOut, FiX } from 'react-icons/fi';

const MemberList = ({
  list,
  isCreator,
  isMember,
  onAddMemberClick,
  onLeaveList,
  showAddMemberModal,
  onCloseAddMember,
  onSubmitAddMember,
  newMemberEmail,
  onChangeNewMemberEmail,
  addMemberError,
  onRemoveMember,
}) => {
  if (!list) return null;
  const members = Array.isArray(list.members) ? list.members : [];

  return (
    <section className="section">
      <div className="section-header">
        <h2 className="section-title">
          <FaUsers className="section-icon" /> Members
        </h2>
        <div>
          {isCreator && (
            <button onClick={onAddMemberClick} className="btn btn-blue">
              <FiPlus style={{ marginRight: 6 }} /> Add Member
            </button>
          )}
          {!isCreator && isMember && (
            <button onClick={onLeaveList} className="btn btn-danger">
              <FiLogOut style={{ fontSize: 16 }} /> Leave list
            </button>
          )}
        </div>
      </div>

      {showAddMemberModal && (
        <div className="modal-overlay" onClick={onCloseAddMember}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Add Member</h3>
              <button onClick={onCloseAddMember} className="modal-close-btn">
                <FiX />
              </button>
            </div>

            <form onSubmit={onSubmitAddMember}>
              <div className="modal-form-group">
                <label className="modal-label">Email</label>
                <input
                  type="text"
                  placeholder="Enter member email..."
                  value={newMemberEmail}
                  onChange={(e) => {
                    onChangeNewMemberEmail(e.target.value);
                  }}
                  autoFocus
                  className={`modal-input ${addMemberError ? 'error' : ''}`}
                />
                {addMemberError && <div className="modal-error">{addMemberError}</div>}
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  onClick={onCloseAddMember}
                  className="modal-btn-cancel"
                >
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

      {members.length === 0 ? (
        <div className="empty-state">No members</div>
      ) : (
        <div className="members-list">
          {members.map((m) => {
            const isOwner = m.id === list.ownerId;
            const canRemove = isCreator && !isOwner;
            const showSeparatorAfter = isOwner && members.length > 1;
            return (
              <React.Fragment key={m.id}>
                <span
                  className={`member-badge ${isOwner ? 'owner' : ''} ${canRemove ? 'removable' : ''}`}
                  onClick={canRemove ? () => onRemoveMember(m.id) : undefined}
                >
                  {m.name}
                  {canRemove && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveMember(m.id);
                      }}
                      className="member-remove-btn"
                      aria-label={`Remove ${m.name}`}
                    >
                      ×
                    </button>
                  )}
                </span>
                {showSeparatorAfter && <span className="member-separator"></span>}
              </React.Fragment>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default MemberList;