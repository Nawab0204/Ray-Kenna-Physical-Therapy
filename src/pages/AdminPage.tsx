import React, { useEffect, useState } from 'react';
import { Lock, LogOut, RefreshCw, ShieldCheck, Trash2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useClinic } from '../context/ClinicContext';
import { FAQItem } from '../data/faqs';

interface EnquiryRecord {
  id: string;
  referenceId: string;
  fullName: string;
  telephone: string;
  email: string;
  preferredDate: string;
  preferredContactMethod: string;
  treatmentPreference: string;
  status: 'New' | 'Contacted' | 'Scheduled' | 'Archived';
  createdAt: string;
}

interface AuthStatus {
  needsSetup: boolean;
  envPasscodeActive: boolean;
  googlePlacesConfigured: boolean;
}

export const AdminPage: React.FC = () => {
  const { faqs, settings, refreshPublicData } = useClinic();
  const [authStatus, setAuthStatus] = useState<AuthStatus | null>(null);
  const [token, setToken] = useState<string>('');
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [openingNotice, setOpeningNotice] = useState(settings.openingHoursNotice);
  const [appointmentsPolicy, setAppointmentsPolicy] = useState(settings.appointmentsPolicy);
  const [messengerUrl, setMessengerUrl] = useState(settings.messengerUrl);
  const [faqDrafts, setFaqDrafts] = useState<FAQItem[]>(faqs);
  const [saveNotice, setSaveNotice] = useState('');
  const [activeTab, setActiveTab] = useState<'enquiries' | 'settings' | 'faqs' | 'integrations'>(
    'enquiries'
  );

  useEffect(() => {
    setOpeningNotice(settings.openingHoursNotice);
    setAppointmentsPolicy(settings.appointmentsPolicy);
    setMessengerUrl(settings.messengerUrl);
  }, [settings]);

  useEffect(() => {
    setFaqDrafts(faqs);
  }, [faqs]);

  const loadStatus = async () => {
    try {
      const res = await fetch('/api/admin/auth/status');
      if (res.ok) setAuthStatus(await res.json());
    } catch {
      setAuthError('Unable to reach clinic administration server.');
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const fetchEnquiries = async (bearer: string) => {
    const res = await fetch('/api/admin/enquiries', {
      headers: { Authorization: `Bearer ${bearer}` },
    });
    if (res.ok) {
      const data = await res.json();
      setEnquiries(data.enquiries || []);
    }
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passcode.length < 10) {
      setAuthError('Choose a strong passcode of at least 10 characters.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/admin/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not initialise admin credentials.');
        return;
      }
      setToken(data.token);
      setPasscode('');
      setConfirmPasscode('');
      await loadStatus();
      await fetchEnquiries(data.token);
    } catch {
      setAuthError('Network error during setup.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid credentials.');
        return;
      }
      setToken(data.token);
      setPasscode('');
      await fetchEnquiries(data.token);
    } catch {
      setAuthError('Network error during sign-in.');
    } finally {
      setLoading(false);
    }
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryRecord['status']) => {
    const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) await fetchEnquiries(token);
  };

  const deleteEnquiry = async (id: string) => {
    const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) await fetchEnquiries(token);
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveNotice('');
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        openingHoursNotice: openingNotice,
        appointmentsPolicy,
        messengerUrl,
      }),
    });
    if (res.ok) {
      await refreshPublicData();
      setSaveNotice('Clinic settings updated.');
    } else {
      setSaveNotice('Failed to update settings.');
    }
  };

  const saveFaqs = async () => {
    setSaveNotice('');
    const res = await fetch('/api/admin/faqs', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ faqs: faqDrafts }),
    });
    if (res.ok) {
      await refreshPublicData();
      setSaveNotice('FAQs updated.');
    } else {
      setSaveNotice('Failed to update FAQs.');
    }
  };

  return (
    <>
      <SeoHead
        title="Clinic Administration | Ray Kenna Physical Therapy"
        description="Restricted clinic administration portal."
        path="/admin"
        noIndex
      />

      <section className="bg-[#071E34] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Breadcrumbs items={[{ label: 'Clinic Administration' }]} dark />
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Clinic Administration Portal
            </h1>
          </div>
          {token && (
            <button
              type="button"
              onClick={() => {
                setToken('');
                setEnquiries([]);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </section>

      <section className="py-12 min-h-[60vh] bg-[#F7FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {!token ? (
            <div className="max-w-md mx-auto bg-white rounded-3xl border border-[#D9E6F2] p-6 sm:p-8 space-y-5 shadow-[0_10px_30px_-18px_rgba(7,30,52,0.08)]">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-[#0A5C99]" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-[#071E34]">
                  {authStatus?.needsSetup ? 'Initialise Clinic Admin Access' : 'Authorised Sign In'}
                </h2>
              </div>

              {authStatus === null ? (
                <p className="text-sm text-[#475569]">Checking authentication…</p>
              ) : authStatus.needsSetup ? (
                <form onSubmit={handleSetup} className="space-y-4">
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Set a one-time administrator passcode (minimum 10 characters) to claim portal
                    access.
                  </p>
                  <div>
                    <label htmlFor="admin-setup-pw" className="block text-xs font-semibold mb-1.5 text-[#071E34]">
                      New Passcode
                    </label>
                    <input
                      id="admin-setup-pw"
                      type="password"
                      required
                      minLength={10}
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      className="w-full rounded-xl border border-[#D9E6F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="admin-setup-pw2" className="block text-xs font-semibold mb-1.5 text-[#071E34]">
                      Confirm Passcode
                    </label>
                    <input
                      id="admin-setup-pw2"
                      type="password"
                      required
                      minLength={10}
                      value={confirmPasscode}
                      onChange={(e) => setConfirmPasscode(e.target.value)}
                      className="w-full rounded-xl border border-[#D9E6F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  {authError && <p className="text-xs text-red-700">{authError}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-[#0A5C99] py-3 text-sm font-semibold text-white hover:bg-[#071E34] transition-colors cursor-pointer"
                  >
                    {loading ? 'Saving…' : 'Set Passcode & Enter'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label htmlFor="admin-login-pw" className="block text-xs font-semibold mb-1.5 text-[#071E34]">
                      Administrator Passcode
                    </label>
                    <input
                      id="admin-login-pw"
                      type="password"
                      required
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      className="w-full rounded-xl border border-[#D9E6F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  {authError && <p className="text-xs text-red-700">{authError}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-[#071E34] py-3 text-sm font-semibold text-white hover:bg-[#0A5C99] transition-colors cursor-pointer"
                  >
                    {loading ? 'Verifying…' : 'Sign In'}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-[#D9E6F2]">
                  {(
                    [
                      { id: 'enquiries', label: 'Appointment Enquiries' },
                      { id: 'settings', label: 'Hours & Links' },
                      { id: 'faqs', label: 'Manage FAQs' },
                      { id: 'integrations', label: 'Integration Status' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setSaveNotice('');
                        setActiveTab(tab.id);
                      }}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-[#071E34] text-white'
                          : 'text-[#475569] hover:text-[#071E34]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {saveNotice && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488]">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{saveNotice}</span>
                  </p>
                )}
              </div>

              {activeTab === 'enquiries' && (
                <div className="bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden">
                  <div className="px-6 py-4 border-b border-[#D9E6F2] flex items-center justify-between gap-4">
                    <h2 className="font-display text-lg font-semibold text-[#071E34]">
                      Appointment Enquiries ({enquiries.length})
                    </h2>
                    <button
                      type="button"
                      onClick={() => fetchEnquiries(token)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#D9E6F2] px-3 py-1.5 text-xs font-semibold text-[#071E34] hover:bg-[#EEF5FA] cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Refresh</span>
                    </button>
                  </div>

                  {enquiries.length === 0 ? (
                    <div className="p-8 text-center text-sm text-[#475569]">
                      No appointment enquiries submitted yet.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#EEF5FA] text-[#475569] border-b border-[#D9E6F2]">
                          <tr>
                            <th className="py-3 px-4 font-semibold">Ref</th>
                            <th className="py-3 px-4 font-semibold">Name</th>
                            <th className="py-3 px-4 font-semibold">Contact</th>
                            <th className="py-3 px-4 font-semibold">Date</th>
                            <th className="py-3 px-4 font-semibold">Preference</th>
                            <th className="py-3 px-4 font-semibold">Status</th>
                            <th className="py-3 px-4 font-semibold">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#D9E6F2]">
                          {enquiries.map((item) => (
                            <tr key={item.id}>
                              <td className="py-3.5 px-4 font-mono-tabular text-[#071E34]">
                                {item.referenceId}
                              </td>
                              <td className="py-3.5 px-4 font-semibold text-[#071E34]">
                                {item.fullName}
                              </td>
                              <td className="py-3.5 px-4 text-[#475569]">
                                <div className="font-mono-tabular text-[#071E34]">
                                  {item.telephone}
                                </div>
                                <div>{item.email}</div>
                                <div className="text-[11px]">Via: {item.preferredContactMethod}</div>
                              </td>
                              <td className="py-3.5 px-4 font-mono-tabular">{item.preferredDate}</td>
                              <td className="py-3.5 px-4 text-[#475569]">
                                {item.treatmentPreference || 'Advise at assessment'}
                              </td>
                              <td className="py-3.5 px-4">
                                <select
                                  aria-label={`Status for ${item.fullName}`}
                                  value={item.status}
                                  onChange={(e) =>
                                    updateEnquiryStatus(
                                      item.id,
                                      e.target.value as EnquiryRecord['status']
                                    )
                                  }
                                  className="rounded-xl border border-[#D9E6F2] px-2 py-1 text-xs bg-white"
                                >
                                  <option value="New">New</option>
                                  <option value="Contacted">Contacted</option>
                                  <option value="Scheduled">Scheduled</option>
                                  <option value="Archived">Archived</option>
                                </select>
                              </td>
                              <td className="py-3.5 px-4">
                                <button
                                  type="button"
                                  aria-label={`Delete enquiry ${item.referenceId}`}
                                  onClick={() => deleteEnquiry(item.id)}
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'settings' && (
                <form
                  onSubmit={saveSettings}
                  className="bg-white rounded-3xl border border-[#D9E6F2] p-6 sm:p-8 space-y-5 max-w-2xl"
                >
                  <h2 className="font-display text-lg font-semibold text-[#071E34]">
                    Hours Notice &amp; Links
                  </h2>
                  <div>
                    <label htmlFor="set-policy" className="block text-xs font-semibold mb-1.5 text-[#071E34]">
                      Appointment Policy Notice
                    </label>
                    <input
                      id="set-policy"
                      type="text"
                      value={appointmentsPolicy}
                      onChange={(e) => setAppointmentsPolicy(e.target.value)}
                      className="w-full rounded-xl border border-[#D9E6F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="set-hours" className="block text-xs font-semibold mb-1.5 text-[#071E34]">
                      Opening Hours Notice
                    </label>
                    <textarea
                      id="set-hours"
                      rows={3}
                      value={openingNotice}
                      onChange={(e) => setOpeningNotice(e.target.value)}
                      className="w-full rounded-xl border border-[#D9E6F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="set-messenger" className="block text-xs font-semibold mb-1.5 text-[#071E34]">
                      Verified Facebook Messenger URL (https://m.me/...)
                    </label>
                    <input
                      id="set-messenger"
                      type="url"
                      placeholder="https://m.me/..."
                      value={messengerUrl}
                      onChange={(e) => setMessengerUrl(e.target.value)}
                      className="w-full rounded-xl border border-[#D9E6F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#0A5C99] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#071E34] transition-colors cursor-pointer"
                  >
                    Save Settings
                  </button>
                </form>
              )}

              {activeTab === 'faqs' && (
                <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-display text-lg font-semibold text-[#071E34]">
                      FAQ Editor
                    </h2>
                    <button
                      type="button"
                      onClick={saveFaqs}
                      className="rounded-xl bg-[#0A5C99] px-4 py-2 text-xs font-semibold text-white hover:bg-[#071E34] cursor-pointer"
                    >
                      Save FAQs
                    </button>
                  </div>
                  <div className="space-y-4">
                    {faqDrafts.map((faq, idx) => (
                      <div key={faq.id} className="rounded-2xl border border-[#D9E6F2] p-4 space-y-2">
                        <input
                          type="text"
                          aria-label={`FAQ question ${idx + 1}`}
                          value={faq.question}
                          onChange={(e) => {
                            const next = [...faqDrafts];
                            next[idx] = { ...next[idx], question: e.target.value };
                            setFaqDrafts(next);
                          }}
                          className="w-full font-semibold text-sm text-[#071E34] border border-[#D9E6F2] rounded-xl px-3 py-2"
                        />
                        <textarea
                          rows={2}
                          aria-label={`FAQ answer ${idx + 1}`}
                          value={faq.answer}
                          onChange={(e) => {
                            const next = [...faqDrafts];
                            next[idx] = { ...next[idx], answer: e.target.value };
                            setFaqDrafts(next);
                          }}
                          className="w-full text-xs text-[#475569] border border-[#D9E6F2] rounded-xl px-3 py-2"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'integrations' && (
                <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 sm:p-8 space-y-3 text-xs sm:text-sm text-[#475569]">
                  <h2 className="font-display text-lg font-semibold text-[#071E34]">
                    Credential &amp; Integration Readiness
                  </h2>
                  <p>
                    · <strong>Google Places API:</strong>{' '}
                    {authStatus?.googlePlacesConfigured
                      ? 'Configured on server'
                      : 'Awaiting GOOGLE_PLACES_API_KEY & GOOGLE_PLACE_ID'}
                  </p>
                  <p>
                    · <strong>Google Maps Embed:</strong>{' '}
                    {import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY ? 'Configured' : 'Using public embed'}
                  </p>
                  <p>
                    · <strong>Google Analytics 4:</strong>{' '}
                    {import.meta.env.VITE_GA4_MEASUREMENT_ID ? 'Configured (consent-gated)' : 'Not configured'}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
