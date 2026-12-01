import { supabase } from '@/services/supabase';

/** A row of the notes table (supabase/migrations/0001_notes.sql). */
export interface Note {
    id: string;
    text: string;
    created_at: string;
}

// Row Level Security makes every query return only the signed-in user's own notes,
// so no user filter is needed here.
export async function listNotes(): Promise<Note[]> {
    const { data, error } = await supabase.from('notes').select('id, text, created_at').order('created_at', { ascending: false });
    if (error) throw error;
    return data;
}

export async function addNote(text: string): Promise<void> {
    const { error } = await supabase.from('notes').insert({ text });
    if (error) throw error;
}

export async function deleteNote(id: string): Promise<void> {
    const { error } = await supabase.from('notes').delete().eq('id', id);
    if (error) throw error;
}
