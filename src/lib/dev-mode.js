// وضع التطوير المحلي (بدون Firebase/R2): بيحفظ الداتا في .data/content.json والرفع في public/uploads.
// شغّال فقط لو ADMIN_DEV_BYPASS=1 و NODE_ENV مش production. ممنوع تماماً على السيرفر الحقيقي.
export const isDevBypass = () => process.env.ADMIN_DEV_BYPASS === "1" && process.env.NODE_ENV !== "production";
