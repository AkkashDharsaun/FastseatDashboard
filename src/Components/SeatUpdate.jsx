import React, { useState, useEffect } from 'react';
import { Plus, Save, Users, Calendar, Edit3, Clock, Edit } from 'lucide-react';
import CollegeDataContext from '../Contexts/CollegeDatasContext';
import { useContext } from 'react';

const SeatUpdate = () => {
  const [departments, setDepartments] = useState([]);
  const [newDepartment, setNewDepartment] = useState({ name: '', totalSeats: '', availableSeats: '' });
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState({ totalSeats: '', availableSeats: '' });
  const [editingNameId, setEditingNameId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const { collegeData } = useContext(CollegeDataContext);


  useEffect(() => {
    const saved = localStorage.getItem('departments');
    if (saved) {
      setDepartments(JSON.parse(saved));
    }
  }, []);

  const saveDepartments = (updatedDepartments) => {
    localStorage.setItem('departments', JSON.stringify(updatedDepartments));
    setDepartments(updatedDepartments);
  };

  const getCurrentWeek = () => {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const pastDaysOfYear = (now.getTime() - startOfYear.getTime()) / 86400000;
    return Math.ceil((pastDaysOfYear + startOfYear.getDay() + 1) / 7);
  };

  const canUpdateSeats = (weekAdded) => {
    const addedWeek = parseInt(weekAdded);
    const currentWeek = getCurrentWeek();
    return currentWeek > addedWeek;
  };

  const handleAddDepartment = async (e) => {
    e.preventDefault();
    if (!newDepartment.name.trim() || !newDepartment.totalSeats || !newDepartment.availableSeats) return;

    const totalSeats = parseInt(newDepartment.totalSeats);
    const availableSeats = parseInt(newDepartment.availableSeats);

    if (availableSeats > totalSeats) {
      alert('Available seats cannot be more than total seats');
      return;
    }

    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const department = {
      id: Date.now().toString(),
      name: newDepartment.name.trim(),
      totalSeats: totalSeats,
      availableSeats: availableSeats,
      lastUpdated: new Date().toISOString(),
      weekAdded: getCurrentWeek().toString(),
    };

    const updatedDepartments = [...departments, department];
    saveDepartments(updatedDepartments);
    setNewDepartment({ name: '', totalSeats: '', availableSeats: '' });
    setIsSaving(false);
  };

  const handleDeleteDepartment = (id) => {
    const updatedDepartments = departments.filter(dept => dept.id !== id);
    saveDepartments(updatedDepartments);
  };

  const handleEditName = (id, currentName) => {
    setEditingNameId(id);
    setEditingName(currentName);
  };

  const handleSaveName = async (id) => {
    if (!editingName.trim()) {
      alert('Please enter a valid department name');
      return;
    }

    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const updatedDepartments = departments.map(dept =>
      dept.id === id
        ? { ...dept, name: editingName.trim(), lastUpdated: new Date().toISOString() }
        : dept
    );

    saveDepartments(updatedDepartments);
    setEditingNameId(null);
    setEditingName('');
    setIsSaving(false);
  };

  const handleCancelNameEdit = () => {
    setEditingNameId(null);
    setEditingName('');
  };

  const handleEditSeats = (id, totalSeats, availableSeats) => {
    setEditingId(id);
    setEditingData({ totalSeats: totalSeats.toString(), availableSeats: availableSeats.toString() });
  };

  const handleSaveSeats = async (id) => {
    const totalSeats = parseInt(editingData.totalSeats);
    const availableSeats = parseInt(editingData.availableSeats);

    if (!editingData.totalSeats || !editingData.availableSeats || totalSeats < 0 || availableSeats < 0) {
      alert('Please enter valid seat numbers');
      return;
    }

    if (availableSeats > totalSeats) {
      alert('Available seats cannot be more than total seats');
      return;
    }

    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const updatedDepartments = departments.map(dept =>
      dept.id === id
        ? { ...dept, totalSeats, availableSeats, lastUpdated: new Date().toISOString() }
        : dept
    );

    saveDepartments(updatedDepartments);
    setEditingId(null);
    setEditingData({ totalSeats: '', availableSeats: '' });
    setIsSaving(false);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingData({ totalSeats: '', availableSeats: '' });
  };

  const totalSeats = departments.reduce((sum, dept) => sum + dept.totalSeats, 0);
  const totalAvailableSeats = departments.reduce((sum, dept) => sum + dept.availableSeats, 0);
  const occupiedSeats = totalSeats - totalAvailableSeats;

  const currentWeek = getCurrentWeek();
  const currentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{collegeData?.name ? collegeData?.name?.split(" ")[0] : ""} Seat Management</h1>
          <p className="text-gray-600 mt-2">Manage department seat allocations and availability</p>
        </div>
        <div className="mt-4 sm:mt-0 bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 text-blue-600 mr-2" />
            <div>
              <p className="text-sm text-blue-600 font-medium">Week {currentWeek}</p>
              <p className="text-sm text-blue-800">{currentDate}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Departments</p>
              <p className="text-2xl font-bold text-blue-600 mt-2">{departments.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Seats</p>
              <p className="text-2xl font-bold text-indigo-600 mt-2">{totalSeats}</p>
            </div>
            <div className="bg-indigo-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Available Seats</p>
              <p className="text-2xl font-bold text-green-600 mt-2">{totalAvailableSeats}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Occupied Seats</p>
              <p className="text-2xl font-bold text-red-600 mt-2">{occupiedSeats}</p>
            </div>
            <div className="bg-red-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Department Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Add New Department</h2>
            
            <form onSubmit={handleAddDepartment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department Name
                </label>
                <input
                  type="text"
                  value={newDepartment.name}
                  onChange={(e) => setNewDepartment(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="e.g., Computer Science"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Seats
                </label>
                <input
                  type="number"
                  min="0"
                  value={newDepartment.totalSeats}
                  onChange={(e) => setNewDepartment(prev => ({ ...prev, totalSeats: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter total seats"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Available Seats
                </label>
                <input
                  type="number"
                  min="0"
                  value={newDepartment.availableSeats}
                  onChange={(e) => setNewDepartment(prev => ({ ...prev, availableSeats: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter available seats"
                  required
                />
              </div>

              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-blue-700">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Seats can be updated after one week from creation
                </p>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                {isSaving ? 'Adding...' : 'Add Department'}
              </button>
            </form>
          </div>
        </div>

        {/* Departments List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Current Departments</h2>
              <p className="text-gray-600 mt-1">Manage seat allocations and availability</p>
            </div>

            <div className="p-6">
              {departments.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No departments added yet</h3>
                  <p className="text-gray-600">Start by adding your first department using the form on the left.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {departments.map((dept) => {
                    const canUpdate = canUpdateSeats(dept.weekAdded);
                    const occupancyRate = ((dept.totalSeats - dept.availableSeats) / dept.totalSeats * 100).toFixed(1);
                    
                    return (
                      <div key={dept.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                        <div className="flex flex-col gap-4">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <div className="flex-1">
                              {editingNameId === dept.id ? (
                                <div className="flex items-center gap-2 mb-2">
                                  <input
                                    type="text"
                                    value={editingName}
                                    onChange={(e) => setEditingName(e.target.value)}
                                    className="text-lg font-semibold bg-white border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Department name"
                                  />
                                  <button
                                    onClick={() => handleSaveName(dept.id)}
                                    disabled={isSaving}
                                    className="bg-green-600 hover:bg-green-700 text-white p-1 rounded transition-colors disabled:opacity-50"
                                  >
                                    <Save className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={handleCancelNameEdit}
                                    className="bg-gray-600 hover:bg-gray-700 text-white p-1 rounded transition-colors"
                                  >
                                    ×
                                  </button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-2 mb-2">
                                  <h3 className="text-lg font-semibold text-gray-900">{dept.name}</h3>
                                  <button
                                    onClick={() => handleEditName(dept.id, dept.name)}
                                    className="text-gray-400 hover:text-blue-600 transition-colors"
                                    title="Edit department name"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </button>
                                </div>
                              )}
                              <div className="flex items-center gap-4 mt-2">
                                <p className="text-sm text-gray-500">
                                  Added: Week {dept.weekAdded}
                                </p>
                                <p className="text-sm text-gray-500">
                                  Updated: {new Date(dept.lastUpdated).toLocaleDateString()}
                                </p>
                              </div>
                              {!canUpdate && (
                                <div className="mt-2 inline-flex items-center px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">
                                  <Clock className="w-3 h-3 mr-1" />
                                  Updates available next week
                                </div>
                              )}
                            </div>

                            <div className="flex items-center gap-4">
                              {editingId === dept.id ? (
                                <div className="flex items-center gap-2">
                                  <div className="text-center">
                                    <label className="text-xs text-gray-500">Total</label>
                                    <input
                                      type="number"
                                      min="0"
                                      value={editingData.totalSeats}
                                      onChange={(e) => setEditingData(prev => ({ ...prev, totalSeats: e.target.value }))}
                                      className="w-16 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
                                    />
                                  </div>
                                  <div className="text-center">
                                    <label className="text-xs text-gray-500">Available</label>
                                    <input
                                      type="number"
                                      min="0"
                                      value={editingData.availableSeats}
                                      onChange={(e) => setEditingData(prev => ({ ...prev, availableSeats: e.target.value }))}
                                      className="w-16 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
                                    />
                                  </div>
                                  <button
                                    onClick={() => handleSaveSeats(dept.id)}
                                    disabled={isSaving}
                                    className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg transition-colors disabled:opacity-50"
                                  >
                                    <Save className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={handleCancelEdit}
                                    className="bg-gray-600 hover:bg-gray-700 text-white p-2 rounded-lg transition-colors"
                                  >
                                    ×
                                  </button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-4">
                                  <div className="text-center">
                                    <p className="text-lg font-bold text-indigo-600">{dept.totalSeats}</p>
                                    <p className="text-xs text-gray-500">Total</p>
                                  </div>
                                  <div className="text-center">
                                    <p className="text-lg font-bold text-green-600">{dept.availableSeats}</p>
                                    <p className="text-xs text-gray-500">Available</p>
                                  </div>
                                  <div className="text-center">
                                    <p className="text-lg font-bold text-red-600">{dept.totalSeats - dept.availableSeats}</p>
                                    <p className="text-xs text-gray-500">Occupied</p>
                                  </div>
                                  
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => handleEditSeats(dept.id, dept.totalSeats, dept.availableSeats)}
                                      disabled={!canUpdate}
                                      className={`p-2 rounded-lg transition-colors ${
                                        canUpdate 
                                          ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                      }`}
                                      title={canUpdate ? "Edit seats" : "Updates available next week"}
                                    >
                                      <Edit3 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div className="w-full">
                            <div className="flex justify-between text-sm text-gray-600 mb-1">
                              <span>Occupancy Rate</span>
                              <span>{occupancyRate}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-gradient-to-r from-green-500 to-red-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${occupancyRate}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatUpdate;
