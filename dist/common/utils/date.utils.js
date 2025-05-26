"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DateUtils = void 0;
class DateUtils {
    static toValidDate(value, defaultValue = null) {
        if (!value) {
            return defaultValue;
        }
        try {
            const date = new Date(value);
            if (isNaN(date.getTime())) {
                return defaultValue;
            }
            return date;
        }
        catch (error) {
            console.error(`Error al convertir a fecha: ${value}`, error);
            return defaultValue;
        }
    }
    static daysDifference(date1, date2) {
        const validDate1 = this.toValidDate(date1);
        const validDate2 = this.toValidDate(date2);
        if (!validDate1 || !validDate2) {
            return null;
        }
        const diffTime = Math.abs(validDate2.getTime() - validDate1.getTime());
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    static formatDateOnly(date) {
        const validDate = this.toValidDate(date);
        if (!validDate) {
            return null;
        }
        return validDate.toISOString().split('T')[0];
    }
}
exports.DateUtils = DateUtils;
//# sourceMappingURL=date.utils.js.map