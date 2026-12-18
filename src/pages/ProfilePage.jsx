
import { useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Edit3,
  Mail,
  MapPin,
  Phone,
  Save,
  Shield,
  UserCheck,
  X,
} from 'lucide-react';

export function ProfilePage({ member, onSaveProfile }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(member);
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  useEffect(() => {
    setFormData(member);
  }, [member]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setSavedMessage('');

    try {
      await onSaveProfile(formData);
      setIsEditing(false);
      setSavedMessage('Profile details updated successfully.');
    } catch (error) {
      setSavedMessage('Unable to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(member);
    setIsEditing(false);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {savedMessage && (
        <div
          role="status"
          className="flex items-center justify-between rounded-[10px] border border-[#249B62]/30 bg-[#249B62]/10 px-4 py-3 text-sm font-medium text-[#1A7A4C]"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <span>{savedMessage}</span>
          </span>

          <button
            type="button"
            onClick={() => setSavedMessage('')}
            aria-label="Dismiss notification"
            className="rounded p-1 hover:bg-[#249B62]/15"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="rounded-[10px] border border-slate-200/90 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[12px] border border-slate-200 bg-slate-100">
              <img
                src={member.avatarUrl}
                alt={member.fullName}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <p className="text-xs font-medium text-[#2874C8]">
                {member.designation}
              </p>

              <h2 className="mt-1 font-display text-2xl font-bold text-[#15365C]">
                {member.fullName}
              </h2>

              <p className="mt-1 text-sm text-slate-600">
                Member ID:{' '}
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {member.memberId}
                </span>

                <span className="mx-2 text-slate-300" aria-hidden="true">
                  ·
                </span>

                <span>{member.panchayatName}</span>
              </p>
            </div>
          </div>

          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#2874C8] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F61AC] focus-visible:outline-2 focus-visible:outline-[#2874C8]"
            >
              <Edit3 className="h-4 w-4" aria-hidden="true" />
              <span>Edit Profile</span>
            </button>
          )}
        </div>
      </div>

      {isEditing ? (
        <form
          onSubmit={handleSubmit}
          className="rounded-[10px] border border-slate-200/90 bg-white p-6 shadow-sm"
        >
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Edit Panchayat Member Information
            </h3>

            <p className="mt-0.5 text-xs text-slate-500">
              Keep contact and jurisdiction details up to date for water safety alerts.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-medium text-slate-700"
              >
                Full Name
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-[#2874C8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="memberId"
                className="block text-xs font-medium text-slate-700"
              >
                Member ID
              </label>

              <input
                id="memberId"
                name="memberId"
                type="text"
                disabled
                value={formData.memberId}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-sm text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="panchayatName"
                className="block text-xs font-medium text-slate-700"
              >
                Panchayat Name
              </label>

              <input
                id="panchayatName"
                name="panchayatName"
                type="text"
                required
                value={formData.panchayatName}
                onChange={handleInputChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-[#2874C8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="villageName"
                className="block text-xs font-medium text-slate-700"
              >
                Village Name
              </label>

              <input
                id="villageName"
                name="villageName"
                type="text"
                required
                value={formData.villageName}
                onChange={handleInputChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-[#2874C8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="district"
                className="block text-xs font-medium text-slate-700"
              >
                District
              </label>

              <input
                id="district"
                name="district"
                type="text"
                required
                value={formData.district}
                onChange={handleInputChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-[#2874C8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="state"
                className="block text-xs font-medium text-slate-700"
              >
                State
              </label>

              <input
                id="state"
                name="state"
                type="text"
                required
                value={formData.state}
                onChange={handleInputChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-[#2874C8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-slate-700"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-[#2874C8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-xs font-medium text-slate-700"
              >
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleInputChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 tabular-nums focus:border-[#2874C8] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#249B62] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E8251] disabled:opacity-60"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="rounded-[10px] border border-slate-200/90 bg-white p-6 shadow-sm">
          <h3 className="font-display text-base font-semibold text-slate-900">
            Official Panchayat & Contact Record
          </h3>

          <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <UserCheck
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2874C8]"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-slate-500">Full Name</dt>
                <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                  {member.fullName}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Shield
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#15365C]"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-slate-500">Member ID</dt>
                <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {member.memberId}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Building2
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2874C8]"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-slate-500">Panchayat Name</dt>
                <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                  {member.panchayatName}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#249B62]"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-slate-500">Village Name</dt>
                <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                  {member.villageName}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-slate-400"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-slate-500">District</dt>
                <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                  {member.district}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-slate-400"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-slate-500">State</dt>
                <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                  {member.state}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2874C8]"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-slate-500">Email</dt>
                <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                  {member.email}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#249B62]"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-slate-500">Phone Number</dt>
                <dd className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums">
                  {member.phone}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
