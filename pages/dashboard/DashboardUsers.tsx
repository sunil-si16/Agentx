// pages/dashboard/DashboardUsers.tsx
import React, { useState, useCallback } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Label from '../../components/Label';
import Alert from '../../components/Alert';
import { User } from '../../types';
import { MOCK_USERS } from '../../constants';
import { PencilIcon, TrashIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const DashboardUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showAlert, setShowAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const openModal = useCallback((user?: User) => {
    setCurrentUser(user || { id: '', name: '', email: '', role: 'user' });
    setFormErrors({});
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setCurrentUser(null);
    setFormErrors({});
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setCurrentUser((prev) => prev ? { ...prev, [id]: value } : null);
    if (formErrors[id]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  }, [formErrors]);

  const validateForm = useCallback(() => {
    const errors: Record<string, string> = {};
    if (!currentUser?.name?.trim()) errors.name = 'Name is required.';
    if (!currentUser?.email?.trim()) errors.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(currentUser.email)) errors.email = 'Invalid email format.';
    if (!currentUser?.role) errors.role = 'Role is required.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, [currentUser]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !currentUser) {
      return;
    }

    if (currentUser.id) {
      // Update existing user
      setUsers((prev) => prev.map((user) => (user.id === currentUser.id ? currentUser : user)));
      setShowAlert({ type: 'success', message: `User "${currentUser.name}" updated successfully!` });
    } else {
      // Add new user
      const newId = String(users.length > 0 ? Math.max(...users.map(u => parseInt(u.id))) + 1 : 1);
      const newUserWithId = { ...currentUser, id: newId };
      setUsers((prev) => [...prev, newUserWithId]);
      setShowAlert({ type: 'success', message: `New user "${currentUser.name}" created successfully!` });
    }
    closeModal();
  }, [currentUser, users, validateForm, closeModal]);

  const handleDelete = useCallback((id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers((prev) => prev.filter((user) => user.id !== id));
      setShowAlert({ type: 'success', message: 'User deleted successfully!' });
    }
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-extrabold text-text mb-8">User Management</h1>

      {showAlert && (
        <Alert
          type={showAlert.type}
          message={showAlert.message}
          onClose={() => setShowAlert(null)}
          autoClose={5000}
          className="mb-6"
        />
      )}

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-text">Platform Users</h2>
        <Button onClick={() => openModal()} variant="primary">
          Add New User
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <Card key={user.id} className="p-5 flex flex-col justify-between" hoverable>
            <div>
              <div className="flex items-center mb-3">
                <UserGroupIcon className="h-6 w-6 text-primary mr-3" />
                <h3 className="text-xl font-semibold text-text">{user.name}</h3>
              </div>
              <p className="text-text-secondary text-sm mb-1">{user.email}</p>
              <p className="text-sm text-text-secondary">Role: <span className="font-medium text-primary capitalize">{user.role}</span></p>
            </div>
            <div className="flex space-x-2 mt-4">
              <Button variant="outline" size="sm" onClick={() => openModal(user)}>
                <PencilIcon className="h-4 w-4 mr-1" /> Edit
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleDelete(user.id)}>
                <TrashIcon className="h-4 w-4 mr-1" /> Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal} title={currentUser?.id ? 'Edit User' : 'Add New User'}>
        <form onSubmit={handleSubmit}>
          <Input
            id="name"
            label="Name"
            value={currentUser?.name || ''}
            onChange={handleChange}
            error={formErrors.name}
          />
          <Input
            id="email"
            label="Email"
            type="email"
            value={currentUser?.email || ''}
            onChange={handleChange}
            error={formErrors.email}
          />
          <div className="mb-4">
            <Label htmlFor="role">Role</Label>
            <select
              id="role"
              value={currentUser?.role || 'user'}
              onChange={handleChange}
              className={`block w-full px-4 py-2 bg-background border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200 ${formErrors.role ? 'border-red-500' : ''}`}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            {formErrors.role && <p className="mt-1 text-sm text-red-500">{formErrors.role}</p>}
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <Button type="button" variant="ghost" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {currentUser?.id ? 'Save Changes' : 'Add User'}
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export default DashboardUsers;