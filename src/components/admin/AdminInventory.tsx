import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { SparePart, PartCategory, PartCondition } from '../../types';
import { formatMoney } from '../../utils/formatters';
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

const STUDIO_PRESETS = [
  { label: 'Brake Pads', url: '/parts/brake-pads.jpg' },
  { label: 'Brake Rotor', url: '/parts/brake-rotor.jpg' },
  { label: 'Coils & Plugs', url: '/parts/ignition-coils.jpg' },
  { label: 'Shock Strut', url: '/parts/shock-absorber.jpg' },
  { label: 'Filters', url: '/parts/filter-kit.jpg' },
  { label: 'Engine / Pump', url: '/parts/engine-parts.jpg' }
];

export const AdminInventory: React.FC = () => {
  const { parts, brands, addPart, updatePart, deletePart, updateStock, marketRegion } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMake, setSelectedMake] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPart, setEditingPart] = useState<SparePart | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    brandId: 'toyota',
    partManufacturer: 'Bosch',
    oemNumber: '',
    sku: '',
    category: 'Brakes & Rotors' as PartCategory,
    condition: 'Genuine OEM' as PartCondition,
    price: 89.0,
    originalPrice: 110.0,
    stock: 20,
    image: '/parts/brake-pads.jpg',
    shortDescription: 'Direct-fit factory replacement part built to OEM standards.',
    supplierName: 'Direct OEM Depot'
  });

  const openAddModal = () => {
    setEditingPart(null);
    setFormData({
      title: '',
      brandId: brands[0]?.id || 'toyota',
      partManufacturer: 'Bosch',
      oemNumber: '',
      sku: `SKU-${Date.now().toString().slice(-6)}`,
      category: 'Brakes & Rotors',
      condition: 'Genuine OEM',
      price: 89.0,
      originalPrice: 110.0,
      stock: 20,
      image: '/parts/brake-pads.jpg',
      shortDescription: 'Direct-fit factory replacement part built to OEM standards.',
      supplierName: 'Direct OEM Depot'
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
        features: ['Factory-calibrated fitment', 'Direct bolt-on replacement', '2-year warranty'],
        specifications: {
          'Origin': 'Authorized Depot',
          'Standard': 'ISO 9001 Certified'
        },
        compatibleVehicles: [
          { make: brandName, model: brandObj?.models[0] || 'All Models', years: '2018 - 2025' }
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
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-carbon-200 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-carbon-900 flex items-center gap-2">
            <Package className="w-5 h-5 text-brand-600" />
            <span>Spare Parts Catalog & Stock Manager</span>
          </h2>
          <p className="text-xs text-carbon-500 mt-0.5">
            Add new spare parts, edit OEM part numbers, update prices, and manage warehouse stock
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 transition-colors shadow-subtle shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Spare Part</span>
        </button>
      </div>

      {/* Filter Row */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search by part name, OEM #, SKU, or car brand..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
          />
          <Search className="w-4 h-4 text-carbon-400 absolute left-3 top-3 pointer-events-none" />
        </div>

        <select
          value={selectedMake}
          onChange={e => setSelectedMake(e.target.value)}
          className="w-full sm:w-56 text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
        >
          <option value="">All Brands ({parts.length})</option>
          {brands.map(b => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      {/* Parts Table */}
      <div className="bg-white rounded-xl border border-carbon-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-carbon-50 text-carbon-600 border-b border-carbon-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Part</th>
                <th className="px-4 py-3 font-semibold">OEM / SKU</th>
                <th className="px-4 py-3 font-semibold">Car Brand</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Stock</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-carbon-100 text-carbon-800">
              {filteredParts.map(part => (
                <tr key={part.id} className="hover:bg-carbon-50/70 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={part.image}
                        alt={part.title}
                        className="w-10 h-10 rounded-lg object-cover border border-carbon-200 bg-[#F4F6F8] shrink-0"
                      />
                      <div>
                        <div className="font-bold text-xs text-carbon-900 leading-snug line-clamp-1 max-w-xs">
                          {part.title}
                        </div>
                        <div className="text-[11px] text-carbon-400">
                          {part.partManufacturer} &middot; {part.condition}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3 tabular-nums">
                    <div className="font-bold text-carbon-900">{part.oemNumber}</div>
                    <div className="text-[10px] text-carbon-400">{part.sku}</div>
                  </td>

                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded bg-carbon-100 text-carbon-800 border border-carbon-200 font-semibold text-[11px]">
                      {part.brandName}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-carbon-600 text-[11px]">
                    {part.category}
                  </td>

                  <td className="px-4 py-3 font-bold text-carbon-900 tabular-nums">
                    {formatMoney(part.price, marketRegion)}
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 tabular-nums">
                      <button
                        type="button"
                        onClick={() => updateStock(part.id, -1)}
                        className="text-carbon-400 hover:text-carbon-700 p-0.5"
                        title="Decrease stock"
                      >
                        <MinusCircle className="w-3.5 h-3.5" />
                      </button>
                      <span
                        className={`font-bold px-1.5 py-0.5 rounded ${
                          part.stock <= 5 ? 'bg-amber-100 text-amber-900' : 'text-carbon-900'
                        }`}
                      >
                        {part.stock}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateStock(part.id, 1)}
                        className="text-carbon-400 hover:text-carbon-700 p-0.5"
                        title="Increase stock"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>

                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(part)}
                        title="Edit Part"
                        className="p-1.5 text-carbon-500 hover:text-brand-600 hover:bg-carbon-100 rounded transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Delete ${part.title}?`)) {
                            deletePart(part.id);
                          }
                        }}
                        title="Delete Part"
                        className="p-1.5 text-carbon-500 hover:text-rose-600 hover:bg-carbon-100 rounded transition-colors"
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
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-carbon-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-carbon-300 shadow-modal overflow-hidden text-carbon-900 max-h-[90vh] flex flex-col justify-between">
            <div className="bg-carbon-900 text-white px-6 py-4 flex items-center justify-between shrink-0">
              <h3 className="font-bold text-sm">
                {editingPart ? `Edit Part: ${editingPart.title}` : 'Add New Spare Part'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-carbon-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Part Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Front Ceramic Brake Pads, Oil Filter Kit"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Car Brand *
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
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
                  >
                    <option value="Brakes & Rotors">Brakes & Rotors</option>
                    <option value="Engine Parts">Engine Parts</option>
                    <option value="Suspension & Steering">Suspension & Steering</option>
                    <option value="Electrical & Ignition">Electrical & Ignition</option>
                    <option value="Cooling & Heating">Cooling & Heating</option>
                    <option value="Filters & Service">Filters & Service</option>
                    <option value="Transmission">Transmission</option>
                    <option value="Body & Lighting">Body & Lighting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    OEM Part Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 04465-33470"
                    value={formData.oemNumber}
                    onChange={e => setFormData({ ...formData, oemNumber: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    SKU
                  </label>
                  <input
                    type="text"
                    value={formData.sku}
                    onChange={e => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Parts Maker
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Brembo, Bosch, Denso"
                    value={formData.partManufacturer}
                    onChange={e => setFormData({ ...formData, partManufacturer: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Part Grade
                  </label>
                  <select
                    value={formData.condition}
                    onChange={e => setFormData({ ...formData, condition: e.target.value as any })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
                  >
                    <option value="Genuine OEM">Genuine OEM</option>
                    <option value="OE Replacement">OE Replacement</option>
                    <option value="Performance">Performance</option>
                    <option value="Remanufactured">Remanufactured</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Base Price ($ USD) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Stock Count *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value, 10) || 0 })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none tabular-nums"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-carbon-700 mb-1.5">
                    Studio Product Photo
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {STUDIO_PRESETS.map(p => (
                      <button
                        type="button"
                        key={p.url}
                        onClick={() => setFormData({ ...formData, image: p.url })}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors ${
                          formData.image === p.url
                            ? 'bg-carbon-900 text-white border-carbon-900'
                            : 'bg-carbon-50 text-carbon-700 border-carbon-200 hover:border-carbon-400'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Short Description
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
                  className="px-4 py-2 text-xs font-semibold text-carbon-700 hover:bg-carbon-100 rounded-lg"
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
