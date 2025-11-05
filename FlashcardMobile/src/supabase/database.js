/**
 * Supabase Database Functions
 * Handles all database operations for lists and words
 */

import supabase from "./client";
import { TABLES, DEFAULT_LISTS } from "./config";

// ==================== LISTS OPERATIONS ====================

/**
 * Get all lists for the current user
 * For guest users, returns all lists (no user_id filter)
 * @returns {Promise<Object>} Lists data
 */
export const getLists = async () => {
  try {
    // Önce kullanıcı oturumunu kontrol et
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    // Misafir kullanıcılar için (user yoksa veya hata varsa) tüm listeleri göster
    // Not: Misafir kullanıcılar için Supabase auth'tan user gelmeyecek, bu yüzden !user kontrolü yeterli
    if (userError || !user) {
      // Misafir kullanıcılar için user_id filtresi olmadan tüm listeleri çek
      // RLS kuralları izin veriyorsa tüm listeler görünecek
      const { data, error } = await supabase
        .from(TABLES.LISTS)
        .select("*")
        .order("inserted_at", { ascending: false });

      if (error) {
        console.error("Error fetching lists for guest:", error);
        throw error;
      }

      return { success: true, data: data || [] };
    }

    // Normal kullanıcılar için sadece kendi listelerini göster
    const { data, error } = await supabase
      .from(TABLES.LISTS)
      .select("*")
      .eq("user_id", user.id)
      .order("inserted_at", { ascending: false });

    if (error) {
      console.error("Error fetching lists for user:", error);
      throw error;
    }

    return { success: true, data: data || [] };
  } catch (error) {
    console.error("getLists error:", error);
    return { success: false, error: error.message, data: [] };
  }
};

/**
 * Get a specific list by ID
 * @param {string} listId - List ID
 * @returns {Promise<Object>} List data
 */
export const getList = async (listId) => {
  try {
    const { data, error } = await supabase
      .from(TABLES.LISTS)
      .select("*")
      .eq("id", listId)
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error("Get list error:", error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Create a new list
 * @param {Object} listData - List data
 * @returns {Promise<Object>} Created list
 */
export const createList = async (listData) => {
  try {
    // Get current user
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not authenticated");

    const { data, error } = await supabase
      .from(TABLES.LISTS)
      .insert([
        {
          ...listData,
          user_id: user.id,
          inserted_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error("Create list error:", error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Update a list
 * @param {string} listId - List ID
 * @param {Object} updates - Updates to apply
 * @returns {Promise<Object>} Updated list
 */
export const updateList = async (listId, updates) => {
  try {
    const { data, error } = await supabase
      .from(TABLES.LISTS)
      .update(updates)
      .eq("id", listId)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error("Update list error:", error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Delete a list
 * @param {string} listId - List ID
 * @returns {Promise<Object>} Delete result
 */
export const deleteList = async (listId) => {
  try {
    const { error } = await supabase
      .from(TABLES.LISTS)
      .delete()
      .eq("id", listId);

    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error("Delete list error:", error.message);
    return { success: false, error: error.message };
  }
};

// ==================== WORDS OPERATIONS ====================

/**
 * Get all words for a specific list
 * @param {string} listId - List ID
 * @returns {Promise<Object>} Words data
 */
export const getListWords = async (listId) => {
  try {
    const { data, error } = await supabase
      .from(TABLES.WORDS)
      .select("*")
      .eq("list_id", listId)
      .order("inserted_at", { ascending: true });

    if (error) throw error;

    return { success: true, data: data || [] };
  } catch (error) {
    console.error("Get list words error:", error.message);
    return { success: false, error: error.message, data: [] };
  }
};

/**
 * Get a specific word by ID
 * @param {string} wordId - Word ID
 * @returns {Promise<Object>} Word data
 */
export const getWord = async (wordId) => {
  try {
    const { data, error } = await supabase
      .from(TABLES.WORDS)
      .select("*")
      .eq("id", wordId)
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error("Get word error:", error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Create a new word
 * @param {Object} wordData - Word data
 * @returns {Promise<Object>} Created word
 */
export const createWord = async (wordData) => {
  try {
    const { data, error } = await supabase
      .from(TABLES.WORDS)
      .insert([
        {
          ...wordData,
          inserted_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error("Create word error:", error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Update a word
 * @param {string} wordId - Word ID
 * @param {Object} updates - Updates to apply
 * @returns {Promise<Object>} Updated word
 */
export const updateWord = async (wordId, updates) => {
  try {
    const { data, error } = await supabase
      .from(TABLES.WORDS)
      .update(updates)
      .eq("id", wordId)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error("Update word error:", error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Delete a word
 * @param {string} wordId - Word ID
 * @returns {Promise<Object>} Delete result
 */
export const deleteWord = async (wordId) => {
  try {
    const { error } = await supabase
      .from(TABLES.WORDS)
      .delete()
      .eq("id", wordId);

    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error("Delete word error:", error.message);
    return { success: false, error: error.message };
  }
};

// ==================== USER INITIALIZATION ====================

/**
 * Create default lists for a new user
 * This function should be called after user registration
 * @param {string} userId - User ID
 * @returns {Promise<Object>} Creation result
 */
export const createDefaultLists = async (userId) => {
  try {
    const createdLists = [];

    // Create each default list
    for (const listTemplate of DEFAULT_LISTS) {
      // Create the list
      const { data: list, error: listError } = await supabase
        .from(TABLES.LISTS)
        .insert([
          {
            title: listTemplate.title,
            description: listTemplate.description,
            level: listTemplate.level,
            image_url: listTemplate.image_url,
            user_id: userId,
            inserted_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (listError) throw listError;

      // Create words for this list
      const wordsToInsert = listTemplate.words.map((word) => ({
        ...word,
        list_id: list.id,
        inserted_at: new Date().toISOString(),
      }));

      const { error: wordsError } = await supabase
        .from(TABLES.WORDS)
        .insert(wordsToInsert);

      if (wordsError) throw wordsError;

      createdLists.push(list);
    }

    return { success: true, data: createdLists };
  } catch (error) {
    console.error("Create default lists error:", error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Check if user has any lists (to determine if default lists should be created)
 * @returns {Promise<Object>} Check result
 */
export const checkUserHasLists = async () => {
  try {
    const { data, error } = await supabase
      .from(TABLES.LISTS)
      .select("id", { count: "exact" })
      .limit(1);

    if (error) throw error;

    return { success: true, hasLists: data && data.length > 0 };
  } catch (error) {
    console.error("Check user lists error:", error.message);
    return { success: false, error: error.message, hasLists: false };
  }
};
