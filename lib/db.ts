import { neon } from "@neondatabase/serverless";
const { getDatabaseUrlOrThrow } = require("./buildDatabaseUrl");

const databaseUrl: string = getDatabaseUrlOrThrow();
if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL or PG credentials not provided; cannot initialize DB client"
  );
}

const sql = neon(databaseUrl);

export async function getConversations(userId: string) {
  return sql`
    SELECT id, title, category, created_at, updated_at
    FROM conversations
    WHERE user_id = ${userId}
    ORDER BY updated_at DESC
    LIMIT 20
  `;
}

export async function createConversation(
  userId: string,
  title: string,
  category: string
) {
  return sql`
    INSERT INTO conversations (user_id, title, category)
    VALUES (${userId}, ${title}, ${category})
    RETURNING id, title, category, created_at
  `;
}

export async function saveMessage(
  conversationId: string,
  role: string,
  content: string,
  category: string
) {
  return sql`
    INSERT INTO messages (conversation_id, role, content, category)
    VALUES (${conversationId}, ${role}, ${content}, ${category})
    RETURNING id, role, content, category, created_at
  `;
}

export async function getMessages(conversationId: string) {
  return sql`
    SELECT id, role, content, category, created_at
    FROM messages
    WHERE conversation_id = ${conversationId}
    ORDER BY created_at ASC
  `;
}

export async function getFAQs(category?: string) {
  if (category) {
    return sql`
      SELECT id, question, answer, category, views_count, helpful_count, unhelpful_count
      FROM faqs
      WHERE category = ${category}
      ORDER BY helpful_count DESC
      LIMIT 10
    `;
  }
  return sql`
    SELECT id, question, answer, category, views_count, helpful_count, unhelpful_count
    FROM faqs
    ORDER BY views_count DESC
    LIMIT 20
  `;
}

export async function searchFAQs(query: string) {
  return sql`
    SELECT id, question, answer, category, views_count, helpful_count, unhelpful_count
    FROM faqs
    WHERE question ILIKE ${`%${query}%`} OR answer ILIKE ${`%${query}%`} OR keywords ILIKE ${`%${query}%`}
    ORDER BY helpful_count DESC
    LIMIT 10
  `;
}

export async function saveFeedback(
  messageId: string,
  rating: string,
  comment?: string
) {
  return sql`
    INSERT INTO feedback (message_id, rating, comment)
    VALUES (${messageId}, ${rating}, ${comment || null})
    RETURNING id, rating, created_at
  `;
}

export async function getCampusData(category: string) {
  return sql`
    SELECT id, title, content, metadata
    FROM campus_data
    WHERE category = ${category}
    LIMIT 20
  `;
}

export async function updateFAQViews(faqId: string) {
  return sql`
    UPDATE faqs
    SET views_count = views_count + 1
    WHERE id = ${faqId}
  `;
}

export async function updateFAQHelpful(faqId: string, isHelpful: boolean) {
  if (isHelpful) {
    return sql`
      UPDATE faqs
      SET helpful_count = helpful_count + 1
      WHERE id = ${faqId}
    `;
  }
  return sql`
    UPDATE faqs
    SET unhelpful_count = unhelpful_count + 1
    WHERE id = ${faqId}
  `;
}
