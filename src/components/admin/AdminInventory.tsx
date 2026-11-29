import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { SparePart, PartCategory, PartCondition } from '../../types';
import {
  Package,
  Plus,
  Search,
  Edit,
  Trash2,
  PlusCircle,
  MinusCircle,
  X
} from 'lucide-react';

export const AdminInventory: React.FC = () => {
  const { parts, brands, addPart, updatePart, deletePart, updateStock } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMake, setSelectedMake] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPart, setEditingPart] = useState<SparePart | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    brandId: 'toyota',
    partManufacturer: 'OEM Genuine',
    oemNumber: '',
    sku: '',
    category: 'Brakes & Rotors' as PartCategory,
    condition: 'Genuine OEM' as PartCondition,
    price: 99.00,
    originalPrice: 120.00,
    stock: 20,
    image: 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'High precision engineered replacement part matching OEM specifications.',
    supplierName: 'Direct OEM Depots'
  });

  const openAddModal = () => {
    setEditingPart(null);
    setFormData({
      title: '',
      brandId: brands[0]?.id || 'toyota',
      partManufacturer: 'OEM Genuine',
      oemNumber: '',
      sku: `SKU-${Date.now().toString().slice(-6)}`,
      category: 'Brakes & Rotors',
      condition: 'Genuine OEM',
      price: 99.00,
      originalPrice: 120.00,
      stock: 20,
      image: 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=600&h=450&q=80',
      shortDescription: 'High precision engineered replacement part matching OEM specifications.',
      supplierName: 'Direct OEM Depots'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (part: SparePart) => {
    setEditingPart(part);
    setFormData({
      title: part.title,
      brandId: part.brandId,
      partManufacturer: part.partManufacturer,
      oemNumber: part.oemNumber,
      sku: part.sku,
      category: part.category,
      condition: part.condition,
      price: part.price,
      originalPrice: part.originalPrice || part.price * 1.2,
      stock: part.stock,
      image: part.image,
      shortDescription: part.shortDescription,
      supplierName: part.supplierName
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const brandObj = brands.find(b => b.id === formData.brandId);
    const brandName = brandObj ? brandObj.name : 'Universal';

    if (editingPart) {
      updatePart(editingPart.id, {
        title: formData.title,
        brandId: formData.brandId,
        brandName,
        partManufacturer: formData.partManufacturer,
        oemNumber: formData.oemNumber,
        sku: formData.sku,
        category: formData.category,
        condition: formData.condition,
        price: Number(formData.price),
        originalPrice: Number(formData.originalPrice),
        stock: Number(formData.stock),
        image: formData.image,
        shortDescription: formData.shortDescription,
        supplierName: formData.supplierName
      });
    } else {
      addPart({
        title: formData.title,
        brandId: formData.brandId,
        brandName,
        partManufacturer: formData.partManufacturer,
        oemNumber: formData.oemNumber || `OEM-${Math.floor(10000 + Math.random() * 90000)}`,
        sku: formData.sku || `SKU-${Date.now().toString().slice(-6)}`,
        category: formData.category,
        condition: formData.condition,
        price: Number(formData.price),
        originalPrice: Number(formData.originalPrice),
        stock: Number(formData.stock),
        rating: 5.0,
        reviewCount: 1,
        image: formData.image,
        shortDescription: formData.shortDescription,
        features: ['Factory calibrated tolerances', 'Direct drop-in fitment', 'Certified quality inspection'],
        specifications: {
          'Origin': 'Certified Depots',
          'Standard': 'ISO 9001 Compliance'
        },
        compatibleVehicles: [
          { make: brandName, model: brandObj?.models[0] || 'All Models', years: '2018 - 2024' }
        ],
        weightKg: 2.0,
        warrantyMonths: 24,
        supplierName: formData.supplierName,
        shipsInDays: 1,
        isPopular: true
      });
    }
    setIsModalOpen(false);
  };

  // Filtered Parts
  const filteredParts = parts.filter(p => {
    if (selectedMake && p.brandId.toLowerCase() !== selectedMake.toLowerCase()) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.oemNumber.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top action & filter bar */}
      <div className="bg-white p-5 rounded-xl border border-carbon-200 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-carbon-900 flex items-center gap-2">
            <Package className="w-5 h-5 text-brand-600" />
            Spare Parts Inventory & Catalog Manager
          </h2>
          <p className="text-xs text-carbon-500 font-sans mt-0.5">
            Manage spare part listings, OEM interchange numbers, stock levels, and prices
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold text-xs font-sans flex items-center gap-1.5 transition-colors shadow-subtle shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Spare Part</span>
        </button>
      </div>

      {/* Filter Row */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search by Title, OEM #, SKU, or Company..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full text-xs font-sans pl-9 pr-4 py-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
          />
          <Search className="w-4 h-4 text-carbon-400 absolute left-3 top-3 pointer-events-none" />
        </div>

        <select
          value={selectedMake}
          onChange={e => setSelectedMake(e.target.value)}
          className="w-full sm:w-56 text-xs font-sans p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
        >
          <option value="">All Companies ({parts.length})</option>
          {brands.map(b => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      {/* Parts Table */}
      <div className="bg-white rounded-xl border border-carbon-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto font-sans text-xs">
          <table className="w-full text-left">
            <thead className="bg-carbon-50 text-carbon-600 border-b border-carbon-200">
              <tr>
                <th className="px-4 py-3">Spare Part</th>
                <th className="px-4 py-3">OEM / SKU</th>
                <th className="px-4 py-3">Automobile Make</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">In Stock</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-carbon-100 text-carbon-800">
              {filteredParts.map(part => (
                <tr key={part.id} className="hover:bg-carbon-50/70 transition-colors">
                  {/* Thumbnail & Title */}
                  <td className="px-4 py-3 font-sans">
                    <div className="flex items-center gap-3">
                      <img
                        src={part.image}
                        alt={part.title}
                        className="w-10 h-10 rounded-lg object-cover border border-carbon-200 shrink-0"
                      />
                      <div>
                        <div className="font-bold text-xs text-carbon-900 leading-snug line-clamp-1 max-w-xs">
                          {part.title}
                        </div>
                        <div className="text-[11px] text-carbon-400 font-sans">
                          Mfr: {part.partManufacturer} &bull; {part.condition}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* OEM / SKU */}
                  <td className="px-4 py-3">
                    <div className="font-bold text-carbon-900">{part.oemNumber}</div>
                    <div className="text-[10px] text-carbon-400">{part.sku}</div>
                  </td>

                  {/* Make */}
                  <td className="px-4 py-3 font-sans">
                    <span className="px-2 py-0.5 rounded bg-carbon-100 text-carbon-800 border border-carbon-200 font-semibold text-[11px]">
                      {part.brandName}
                    </span>
                  </td>

                  {/* Category */}
                  <td className="px-4 py-3 text-carbon-600 text-[11px]">
                    {part.category}
                  </td>

                  {/* Price */}
                  <td className="px-4 py-3 font-bold text-carbon-900">
                    ${part.price.toFixed(2)}
                  </td>

                  {/* Stock adjuster */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateStock(part.id, -1)}
                        className="text-carbon-400 hover:text-carbon-700 p-0.5"
                        title="Reduce 1"
                      >
                        <MinusCircle className="w-3.5 h-3.5" />
                      </button>
                      <span className={`font-bold px-1.5 py-0.5 rounded ${
                        part.stock <= 5 ? 'bg-amber-100 text-amber-900' : 'text-carbon-900'
                      }`}>
                        {part.stock}
                      </span>
                      <button
                        onClick={() => updateStock(part.id, 1)}
                        className="text-carbon-400 hover:text-carbon-700 p-0.5"
                        title="Add 1"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(part)}
                        title="Edit Spare Part"
                        className="p-1.5 text-carbon-500 hover:text-brand-600 hover:bg-carbon-100 rounded transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete part ${part.title}?`)) {
                            deletePart(part.id);
                          }
                        }}
                        title="Delete Spare Part"
                        className="p-1.5 text-carbon-500 hover:text-ruby-600 hover:bg-carbon-100 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Part Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-carbon-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-carbon-300 shadow-modal overflow-hidden text-carbon-900 animate-in zoom-in-95 max-h-[90vh] flex flex-col justify-between">
            <div className="bg-carbon-900 text-white px-6 py-4 flex items-center justify-between shrink-0">
              <h3 className="font-bold text-sm">
                {editingPart ? `Edit Spare Part: ${editingPart.title}` : 'Add New Spare Part to Hub'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-carbon-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    Spare Part Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Brembo Front Brake Rotor Set, Denso Alternator"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    Automobile Make Company *
                  </label>
                  <select
                    value={formData.brandId}
                    onChange={e => setFormData({ ...formData, brandId: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
                  >
                    {brands.map(b => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    Component Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
                  >
                    <option value="Brakes & Rotors">Brakes & Rotors</option>
                    <option value="Engine & Drivetrain">Engine & Drivetrain</option>
                    <option value="Suspension & Steering">Suspension & Steering</option>
                    <option value="Ignition & Electrical">Ignition & Electrical</option>
                    <option value="Cooling & AC">Cooling & AC</option>
                    <option value="Filters & Maintenance">Filters & Maintenance</option>
                    <option value="Transmission">Transmission</option>
                    <option value="Body, Lights & Mirrors">Body, Lights & Mirrors</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    OEM Part Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 04465-33470"
                    value={formData.oemNumber}
                    onChange={e => setFormData({ ...formData, oemNumber: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    Internal SKU
                  </label>
                  <input
                    type="text"
                    value={formData.sku}
                    onChange={e => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    Part Manufacturer / Brand
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Brembo, Bosch, Akebono, Denso"
                    value={formData.partManufacturer}
                    onChange={e => setFormData({ ...formData, partManufacturer: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    Condition Standard
                  </label>
                  <select
                    value={formData.condition}
                    onChange={e => setFormData({ ...formData, condition: e.target.value as any })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
                  >
                    <option value="Genuine OEM">Genuine OEM</option>
                    <option value="OEM Tier-1 Certified">OEM Tier-1 Certified</option>
                    <option value="High-Performance">High-Performance</option>
                    <option value="Remanufactured">Remanufactured</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    Selling Price ($) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    Initial Stock Count *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none font-sans"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-sans font-medium text-carbon-700 mb-1">
                    Technical Overview
                  </label>
                  <textarea
                    rows={2}
                    value={formData.shortDescription}
                    onChange={e => setFormData({ ...formData, shortDescription: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-carbon-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-carbon-700 hover:bg-carbon-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold text-xs shadow-subtle"
                >
                  {editingPart ? 'Save Part Updates' : 'Publish Spare Part'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
