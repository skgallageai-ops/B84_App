
import { ActivityRecord, DropdownData } from '../types';
import { DEFAULT_DROPDOWN_DATA } from '../constants';

const RECORDS_KEY = 'roadwise_records';
const SETTINGS_KEY = 'roadwise_dropdown_settings';

export const storageService = {
  // Records Management
  getRecords: (): ActivityRecord[] => {
    const data = localStorage.getItem(RECORDS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveRecord: (record: ActivityRecord): void => {
    const records = storageService.getRecords();
    const index = records.findIndex(r => r.id === record.id);
    if (index > -1) {
      records[index] = record;
    } else {
      records.push(record);
    }
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
  },

  deleteRecord: (id: string): void => {
    const records = storageService.getRecords();
    const filtered = records.filter(r => r.id !== id);
    localStorage.setItem(RECORDS_KEY, JSON.stringify(filtered));
  },

  markAsSubmitted: (ids: string[]): void => {
    const records = storageService.getRecords();
    const updated = records.map(r => 
      ids.includes(r.id) ? { ...r, status: 'submitted' as const } : r
    );
    localStorage.setItem(RECORDS_KEY, JSON.stringify(updated));
  },

  clearSyncedRecords: (): void => {
    const records = storageService.getRecords();
    // Strictly keep ONLY drafts
    const draftsOnly = records.filter(r => r.status === 'draft');
    localStorage.setItem(RECORDS_KEY, JSON.stringify(draftsOnly));
  },

  // Dropdown Settings Management
  getDropdownData: (): DropdownData => {
    const data = localStorage.getItem(SETTINGS_KEY);
    if (!data) return DEFAULT_DROPDOWN_DATA;
    return JSON.parse(data);
  },

  saveDropdownData: (data: DropdownData): void => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(data));
  }
};
