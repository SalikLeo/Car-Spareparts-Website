import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { CarBrand } from '../../types';
import { BrandMark } from '../BrandMark';
import {
  Building2,
  Plus,
  Edit,
  Trash2,
  X,
  Power
} from 'lucide-react';

export const AdminBrands: React.FC = () => {
  const { brands, parts, addBrand, updateBrand, toggleBrandActive, deleteBrand } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<CarBrand | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    country: 'Japan',
    founded: 1990,
    logo: '/parts/brake-pads.jpg',
    models: 'Model A, Model B, Model C',
    description: 'Genuine OEM and replacement spare parts.',
    tier: 'Popular' as CarBrand['tier']
  });

  const openAddModal = () => {
    setEditingBrand(null);
    setFormData({
      name: '',
      country: 'Japan',
      founded: 1990,
      logo: '/parts/brake-pads.jpg',
      models: 'Model A, Model B, Model C',
      description: 'Genuine OEM and replacement spare parts.',
      tier: 'Popular'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (brand: CarBrand) => {
    setEditingBrand(brand);
    setFormData({
      name: brand.name,
      country: brand.country,
      founded: brand.founded,
      logo: brand.logo,
      models: brand.models.join(', '),
      description: brand.description,
      tier: brand.tier
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const modelsArray = formData.models
      .split(',')
      .map(m => m.trim())
      .filter(m => m.length > 0);

    if (editingBrand) {
      updateBrand(editingBrand.id, {
        name: formData.name,
        country: formData.country,
        founded: formData.founded,
        logo: formData.logo,
        models: modelsArray,
        description: formData.description,
        tier: formData.tier
      });
    } else {
      addBrand({
        name: formData.name,
        slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
        country: formData.country,
        founded: formData.founded,
        logo: formData.logo,
        models: modelsArray,
        description: formData.description,
        tier: formData.tier,
        active: true,
        featured: true
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
        <div>
          <h2 className="text-lg font-bold text-carbon-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-brand-600" />
            <span>Car Brands & Models Manager</span>
          </h2>
          <p className="text-xs text-carbon-500 mt-0.5">
            Add, edit, or toggle car manufacturers (Toyota, Honda, Mercedes-Benz, BMW, Ford, etc.)
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 transition-colors shadow-subtle shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Car Brand</span>
        </button>
      </div>

      {/* Brands Table */}
      <div className="bg-white rounded-xl border border-carbon-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-carbon-50 text-carbon-600 border-b border-carbon-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Car Brand</th>
                <th className="px-4 py-3 font-semibold">Origin</th>
                <th className="px-4 py-3 font-semibold">Segment</th>
                <th className="px-4 py-3 font-semibold">Listed Parts</th>
                <th className="px-4 py-3 font-semibold">Supported Models</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-carbon-100 text-carbon-800">
              {brands.map(brand => {
                const brandPartsCount = parts.filter(
                  p =>
                    p.brandId.toLowerCase() === brand.id.toLowerCase() ||
                    p.compatibleVehicles.some(cv => cv.make.toLowerCase() === brand.name.toLowerCase())
                ).length;

                return (
                  <tr key={brand.id} className="hover:bg-carbon-50/70 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <BrandMark name={brand.name} size="sm" />
                        <div>
                          <div className="font-bold text-sm text-carbon-900 leading-tight">
                            {brand.name}
                          </div>
                          <div className="text-[11px] text-carbon-400 tabular-nums">
                            Est. {brand.founded}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-carbon-100 text-carbon-700 border border-carbon-200 text-[11px] font-medium">
                        {brand.country}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-carbon-600 text-[11px] font-medium">
                      {brand.tier}
                    </td>

                    <td className="px-4 py-3 font-bold text-carbon-900 tabular-nums">
                      {brandPartsCount} parts
                    </td>

                    <td className="px-4 py-3 max-w-[220px] truncate text-carbon-500 text-xs">
                      {brand.models.join(', ')}
                    </td>

                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleBrandActive(brand.id)}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold border flex items-center gap-1.5 transition-colors ${
                          brand.active
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                            : 'bg-carbon-100 text-carbon-500 border-carbon-300'
                        }`}
                      >
                        <Power className="w-3 h-3" />
                        <span>{brand.active ? 'Active' : 'Hidden'}</span>
                      </button>
                    </td>

                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(brand)}
                          title="Edit Brand"
                          className="p-1.5 text-carbon-500 hover:text-brand-600 hover:bg-carbon-100 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`Delete ${brand.name} from the directory?`)) {
                              deleteBrand(brand.id);
                            }
                          }}
                          title="Delete Brand"
                          className="p-1.5 text-carbon-500 hover:text-rose-600 hover:bg-carbon-100 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Brand Modal */}
      {isModalOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-carbon-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-xl w-full border border-carbon-300 shadow-modal overflow-hidden text-carbon-900">
            <div className="bg-carbon-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingBrand ? `Edit Brand: ${editingBrand.name}` : 'Add New Car Brand'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-carbon-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mazda, Volvo, Jaguar"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Country *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Japan, Germany, UK, USA"
                    value={formData.country}
                    onChange={e => setFormData({ ...formData, country: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Founded Year
                  </label>
                  <input
                    type="number"
                    value={formData.founded}
                    onChange={e => setFormData({ ...formData, founded: parseInt(e.target.value, 10) || 1900 })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Segment
                  </label>
                  <select
                    value={formData.tier}
                    onChange={e => setFormData({ ...formData, tier: e.target.value as any })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
                  >
                    <option value="Popular">Popular</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Performance">Performance</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Supported Models (Comma-separated) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CX-5, Mazda 3, MX-5"
                    value={formData.models}
                    onChange={e => setFormData({ ...formData, models: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-carbon-700 mb-1">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-carbon-200">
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
                  {editingBrand ? 'Save Changes' : 'Add Brand'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
