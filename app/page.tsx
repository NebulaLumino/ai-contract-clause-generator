'use client';

import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({
    contractType: '',
    governingLaw: '',
    partyType: '',
    clauseCategory: '',
    jurisdiction: '',
    riskLevel: 'Medium',
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.contractType || !form.clauseCategory) {
      setError('Contract type and clause category are required.');
      return;
    }
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">⚖️</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">
              AI Contract Clause Generator
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate standard and boilerplate contract clauses with risk analysis, alternatives, and jurisdiction-specific guidance.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Contract Type *</label>
              <select name="contractType" value={form.contractType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500" required>
                <option value="">Select contract type...</option>
                <option value="Master Services Agreement">Master Services Agreement</option>
                <option value="Non-Disclosure Agreement">Non-Disclosure Agreement</option>
                <option value="Employment Agreement">Employment Agreement</option>
                <option value="Licensing Agreement">Licensing Agreement</option>
                <option value="Purchase Agreement">Purchase Agreement</option>
                <option value="Lease Agreement">Lease Agreement</option>
                <option value="Partnership Agreement">Partnership Agreement</option>
                <option value="Joint Venture Agreement">Joint Venture Agreement</option>
                <option value="Settlement Agreement">Settlement Agreement</option>
                <option value="Consulting Agreement">Consulting Agreement</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Clause Category *</label>
              <select name="clauseCategory" value={form.clauseCategory} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500" required>
                <option value="">Select clause category...</option>
                <option value="Limitation of Liability">Limitation of Liability</option>
                <option value="Confidentiality">Confidentiality</option>
                <option value="Indemnification">Indemnification</option>
                <option value="Termination">Termination</option>
                <option value="Force Majeure">Force Majeure</option>
                <option value="Intellectual Property">Intellectual Property</option>
                <option value="Governing Law & Jurisdiction">Governing Law & Jurisdiction</option>
                <option value="Dispute Resolution">Dispute Resolution</option>
                <option value="Representations & Warranties">Representations & Warranties</option>
                <option value="Assignment">Assignment</option>
                <option value="Non-Compete">Non-Compete</option>
                <option value="Data Protection & Privacy">Data Protection & Privacy</option>
                <option value="Payment Terms">Payment Terms</option>
                <option value="Warranties Disclaimer">Warranties Disclaimer</option>
                <option value="Severability">Severability</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Governing Law</label>
              <input type="text" name="governingLaw" value={form.governingLaw} onChange={handleChange} placeholder="e.g., State of Delaware" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Party Type</label>
              <select name="partyType" value={form.partyType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500">
                <option value="">Select party type...</option>
                <option value="Corporation">Corporation</option>
                <option value="LLC">LLC</option>
                <option value="Partnership">Partnership</option>
                <option value="Sole Proprietor">Sole Proprietor</option>
                <option value="Government Entity">Government Entity</option>
                <option value="Non-Profit">Non-Profit</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Jurisdiction</label>
              <input type="text" name="jurisdiction" value={form.jurisdiction} onChange={handleChange} placeholder="e.g., New York, USA" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Risk Level</label>
              <select name="riskLevel" value={form.riskLevel} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-800 rounded-lg px-4 py-3 text-red-300 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-violet-600 to-violet-800 hover:from-violet-500 hover:to-violet-700 text-white font-semibold py-4 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Generating Clause...' : 'Generate Contract Clause'}
          </button>
        </form>

        {/* Result */}
        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-violet-400 mb-4">Generated Clause</h2>
            <div className="prose prose-invert prose-violet max-w-none">
              <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
