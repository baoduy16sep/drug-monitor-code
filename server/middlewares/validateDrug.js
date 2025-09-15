// middlewares/validateDrug.js
module.exports = function validateDrug(req, res, next) {
    const method = (req.method || '').toUpperCase();
    const { name, dosage, card, pack, perDay } = req.body;

    const has = v => v !== undefined && v !== null && String(v).trim() !== '';

    // Nếu POST (tạo mới): bắt buộc có tất cả fields
    if (method === 'POST') {
        if (!has(name) || !has(dosage) || !has(card) || !has(pack) || !has(perDay)) {
            return res.status(400).json({ message: "All fields (name, dosage, card, pack, perDay) are required." });
        }
    }

    // Nếu field có mặt -> kiểm tra (cho cả POST và PUT). Cho phép UPDATE partial (chỉ kiểm tra những field gửi lên).
    if (has(name) && String(name).trim().length <= 5) {
        return res.status(400).json({ message: "Name must be longer than 5 characters." });
    }

    // Dosage format: allow 1 or 2 digits each part (more flexible than strict 2 digits)
    const dosageRegex = /^\d{1,2}-morning,\d{1,2}-afternoon,\d{1,2}-night$/;
    if (has(dosage) && !dosageRegex.test(String(dosage).trim())) {
        return res.status(400).json({ message: "Dosage must be like: XX-morning,XX-afternoon,XX-night (X is digit)." });
    }

    // Helper to convert to number and validate
    const toNumber = v => {
        if (v === undefined || v === null || v === '') return NaN;
        const n = Number(v);
        return Number.isFinite(n) ? n : NaN;
    };

    if (has(card)) {
        const n = toNumber(card);
        if (Number.isNaN(n) || n <= 1000) {
            return res.status(400).json({ message: "Card must be a number greater than 1000." });
        }
        // replace body value with number so controller/model nhận number
        req.body.card = n;
    }

    if (has(pack)) {
        const n = toNumber(pack);
        if (Number.isNaN(n) || n <= 0) {
            return res.status(400).json({ message: "Pack must be a number greater than 0." });
        }
        req.body.pack = n;
    }

    if (has(perDay)) {
        const n = toNumber(perDay);
        if (Number.isNaN(n) || n <= 0 || n >= 90) {
            return res.status(400).json({ message: "PerDay must be a number between 1 and 89." });
        }
        req.body.perDay = n;
    }

    // everything OK
    next();
};