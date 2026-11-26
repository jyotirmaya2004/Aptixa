'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import type { QuestionImportJob, ImportValidationResult } from '@/types/import';
import { stageImportAction, commitImportAction } from '@/app/admin/actions';
import { MathRenderer } from '@/components/ui/MathRenderer';
import {
  UploadCloud,
  FileSpreadsheet,
  Download,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';

export function BulkImportClient() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importJob, setImportJob] = useState<QuestionImportJob | null>(null);
  const [validationResult, setValidationResult] = useState<ImportValidationResult | null>(null);
  const [activeTab, setActiveTab] = useState<'valid' | 'invalid'>('valid');
  const [commitResult, setCommitResult] = useState<{
    success: boolean;
    importedCount: number;
    failedCount: number;
    errors: string[];
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setImportJob(null);
      setValidationResult(null);
      setCommitResult(null);
      setErrorMessage(null);
    }
  };

  const handleUploadAndStage = () => {
    if (!selectedFile) return;

    setErrorMessage(null);
    const formData = new FormData();
    formData.append('file', selectedFile);

    startTransition(async () => {
      const res = await stageImportAction(formData);
      if (res.success && res.job && res.validation) {
        setImportJob(res.job);
        setValidationResult(res.validation);
        if (res.validation.invalidRecords.length > 0 && res.validation.validRecords.length === 0) {
          setActiveTab('invalid');
        } else {
          setActiveTab('valid');
        }
      } else {
        setErrorMessage(res.error || 'Failed to process and validate uploaded file.');
      }
    });
  };

  const handleCommitImport = () => {
    if (!importJob) return;

    startTransition(async () => {
      const res = await commitImportAction(importJob.id);
      setCommitResult(res);
    });
  };

  const handleDownloadErrorReport = () => {
    if (!validationResult || validationResult.invalidRecords.length === 0) return;

    const headers = ['Row', 'Question Key', 'Question Text', 'Errors'];
    const rows = validationResult.invalidRecords.map((r, i) => [
      i + 1,
      r.question.question_key,
      `"${r.question.question_text.replace(/"/g, '""')}"`,
      `"${(r.errors || []).join('; ').replace(/"/g, '""')}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Aptixa_Import_Errors_${importJob?.id || 'batch'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Title & Instructions header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#0F172A]">
            Bulk Question Ingestion
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Upload questions in bulk via Excel (XLSX), CSV, or JSON. All data is validated before staging.
          </p>
        </div>

        {/* Download Official Template Button */}
        <a
          href="/api/templates/mcq-import"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#0F172A] text-sm font-semibold hover:bg-slate-50 shadow-xs transition-colors shrink-0"
        >
          <FileSpreadsheet size={16} className="text-emerald-600" aria-hidden="true" />
          <span>Download Official Template (.xlsx)</span>
        </a>
      </div>

      {/* Upload Zone Card */}
      <div className="bg-white rounded-2xl border border-black/[0.06] shadow-xs p-6 sm:p-8 space-y-6">
        <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-slate-400 transition-colors bg-slate-50/50">
          <UploadCloud size={44} className="mx-auto text-slate-400" aria-hidden="true" />
          <h3 className="font-serif text-lg font-bold text-[#0F172A] mt-3">
            Select or drag your question file
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Supports official 4-sheet Excel (.xlsx), standard CSV, or structured JSON
          </p>

          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <label className="cursor-pointer px-4 py-2 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] transition-colors">
              <span>Choose File</span>
              <input
                type="file"
                accept=".xlsx,.csv,.json"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            {selectedFile && (
              <span className="text-xs font-semibold text-slate-700 bg-white px-3 py-2 rounded-lg border border-slate-200">
                {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
              </span>
            )}
          </div>
        </div>

        {selectedFile && !importJob && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleUploadAndStage}
              disabled={isPending}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] shadow-sm transition-colors disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <RefreshCw size={16} className="animate-spin" aria-hidden="true" />
                  <span>Validating Staging File...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Parse & Validate Staging Records</span>
                </>
              )}
            </button>
          </div>
        )}

        {errorMessage && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
            <AlertTriangle size={18} className="shrink-0 text-rose-600" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* Post-Validation Staging Review */}
      {validationResult && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
              <div className="text-xs uppercase font-semibold text-slate-400">Total Parsed</div>
              <div className="mt-1 text-2xl font-serif font-bold text-[#0F172A]">
                {validationResult.totalRecords}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-emerald-200 bg-emerald-50/20 shadow-xs">
              <div className="text-xs uppercase font-semibold text-emerald-700">Valid Records</div>
              <div className="mt-1 text-2xl font-serif font-bold text-emerald-800">
                {validationResult.validRecords.length}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-rose-200 bg-rose-50/20 shadow-xs">
              <div className="text-xs uppercase font-semibold text-rose-700">Invalid Records</div>
              <div className="mt-1 text-2xl font-serif font-bold text-rose-800">
                {validationResult.invalidRecords.length}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
              <div className="text-xs uppercase font-semibold text-slate-400">Status</div>
              <div className="mt-1 text-sm font-semibold capitalize text-[#0F172A]">
                {validationResult.isValid ? 'Ready for Commit' : 'Errors Detected'}
              </div>
            </div>
          </div>

          {/* Staging Tabs */}
          <div className="bg-white rounded-2xl border border-black/[0.06] shadow-xs overflow-hidden">
            <div className="flex border-b border-slate-100 px-6 pt-4 gap-6">
              <button
                type="button"
                onClick={() => setActiveTab('valid')}
                className={`pb-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
                  activeTab === 'valid'
                    ? 'border-[#0F172A] text-[#0F172A]'
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                <CheckCircle2 size={16} className="text-emerald-600" aria-hidden="true" />
                <span>Valid Records ({validationResult.validRecords.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('invalid')}
                className={`pb-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
                  activeTab === 'invalid'
                    ? 'border-rose-600 text-rose-600'
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                <AlertTriangle size={16} className="text-rose-600" aria-hidden="true" />
                <span>Invalid Records ({validationResult.invalidRecords.length})</span>
              </button>
            </div>

            {/* Tab 1: Valid Records Table */}
            {activeTab === 'valid' && (
              <div className="p-6">
                {validationResult.validRecords.length === 0 ? (
                  <div className="text-center py-10 text-slate-500 text-sm">
                    No valid records found in this batch.
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="divide-y divide-slate-100">
                      {validationResult.validRecords.map((rec) => (
                        <div key={rec.question.question_key} className="py-4 space-y-1">
                          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                            <span className="font-mono text-[#0F172A]">{rec.question.question_key}</span>
                            <span>• {rec.question.subject}</span>
                            <span>• {rec.question.topic}</span>
                            <span className="capitalize text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                              {rec.question.difficulty}
                            </span>
                          </div>
                          <div className="text-sm text-[#0F172A] font-medium">
                            <MathRenderer content={rec.question.question_text} />
                          </div>
                          <div className="flex flex-wrap gap-2 text-xs text-slate-500 pt-1">
                            {rec.options.map((opt) => (
                              <span key={opt.option_key} className="bg-slate-50 px-2 py-0.5 rounded border border-slate-200/60">
                                <span className="font-bold">{opt.option_key}:</span> {opt.option_text}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Commit Trigger */}
                    {!commitResult && (
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div className="text-xs text-slate-500">
                          {validationResult.validRecords.length} validated questions ready for transactional insertion.
                        </div>
                        <button
                          type="button"
                          onClick={handleCommitImport}
                          disabled={isPending}
                          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 shadow-sm transition-colors disabled:opacity-50"
                        >
                          <CheckCircle2 size={16} aria-hidden="true" />
                          <span>Confirm & Insert {validationResult.validRecords.length} Questions</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Invalid Records Table */}
            {activeTab === 'invalid' && (
              <div className="p-6">
                {validationResult.invalidRecords.length === 0 ? (
                  <div className="text-center py-10 text-emerald-700 text-sm font-semibold">
                    Zero errors detected! All uploaded records passed validation.
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <span className="text-xs text-slate-500 font-semibold uppercase">
                        Validation Error Breakdown
                      </span>
                      <button
                        type="button"
                        onClick={handleDownloadErrorReport}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <Download size={14} aria-hidden="true" />
                        <span>Download Error Report (CSV)</span>
                      </button>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {validationResult.invalidRecords.map((rec) => (
                        <div key={rec.question.question_key} className="py-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-slate-700">
                              {rec.question.question_key}
                            </span>
                          </div>
                          <div className="text-sm text-slate-800">
                            {rec.question.question_text || '(Empty Question Stem)'}
                          </div>
                          <div className="space-y-1">
                            {(rec.errors || []).map((err, i) => (
                              <div key={i} className="text-xs text-rose-700 bg-rose-50 px-2.5 py-1 rounded flex items-center gap-1.5">
                                <AlertTriangle size={12} className="shrink-0" aria-hidden="true" />
                                <span>{err}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Commit Success Banner */}
          {commitResult && (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={24} className="text-emerald-600 shrink-0" aria-hidden="true" />
                <div>
                  <h4 className="font-serif font-bold text-emerald-950 text-base">
                    Import Succeeded
                  </h4>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    {commitResult.importedCount} questions have been committed and added to the question bank.
                  </p>
                </div>
              </div>

              <Link
                href="/admin/questions"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors shrink-0"
              >
                <span>View Question Bank</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
