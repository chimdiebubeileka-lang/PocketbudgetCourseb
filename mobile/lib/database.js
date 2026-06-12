import { supabase } from './supabase';

/**
 * Add a new budget entry
 * @param {string} userId - Current user ID
 * @param {number} amount - Budget amount
 * @param {string} category - Budget category (e.g., 'Food', 'Transport')
 * @param {string} description - Budget description
 * @returns {object} - Created entry or error
 */
export async function addBudgetEntry(userId, amount, category, description) {
  try {
    const { data, error } = await supabase.from('budgets').insert([
      {
        user_id: userId,
        amount,
        category,
        description,
        created_at: new Date(),
      },
    ]);

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Add budget error:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Get all budget entries for a user
 * @param {string} userId - User ID
 * @returns {array} - Budget entries or empty array
 */
export async function getBudgetEntries(userId) {
  try {
    const { data, error } = await supabase
      .from('budgets')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Get budgets error:', error.message);
    return [];
  }
}

/**
 * Delete a budget entry
 * @param {string} entryId - Entry ID to delete
 * @returns {object} - Success or error
 */
export async function deleteBudgetEntry(entryId) {
  try {
    const { error } = await supabase.from('budgets').delete().eq('id', entryId);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Delete budget error:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Update a budget entry
 * @param {string} entryId - Entry ID to update
 * @param {object} updates - Fields to update
 * @returns {object} - Updated entry or error
 */
export async function updateBudgetEntry(entryId, updates) {
  try {
    const { data, error } = await supabase
      .from('budgets')
      .update(updates)
      .eq('id', entryId)
      .select();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Update budget error:', error.message);
    return { success: false, error: error.message };
  }
}
