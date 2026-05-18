# Security Specification - JK Spicy Dosa Cafe

## Data Invariants
1. A menu item must have a positive price.
2. A review must have a rating between 1 and 5.
3. Only approved reviews are visible to the public.
4. Settings are global and can only be modified by administrators.
5. Gallery images must have a valid URL.

## The "Dirty Dozen" Payloads (Attack Vectors)
1. **Unauthenticated Menu Update**: Anonymous user tries to change a price.
2. **Review Rating Poisoning**: User submits a rating of 10.
3. **Review Approved Spoofing**: User submits a review with `isApproved: true` to bypass moderation.
4. **Setting Hijack**: Non-admin tries to change the WhatsApp number in settings.
5. **Gallery Deletion**: Unauthenticated user tries to delete a photo.
6. **Menu Item Injection**: User tries to add a custom field `discountCode: "FREE"` to a menu item.
7. **Review Author Spoofing**: User A tries to delete User B's review.
8. **Massive String Injection**: User tries to submit a 1MB string in the review text.
9. **Negative Price**: User tries to set a menu item price to -100.
10. **ID Poisoning**: User tries to use a 2KB string as a document ID for a review.
11. **System Field Update**: User tries to modify `createdAt` of a review after submission.
12. **Orphaned Write**: Trying to create a review for a non-existent menu item (if we had that link).

## Test Runner (firestore.rules.test.ts)
// This file would be used with the Firebase Emulators in a CI/CD environment.
// For this applet, we enforce these checks directly in the rules.
