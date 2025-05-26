export class DateUtils {
  /**
   * Verifica si un valor es una fecha válida y la devuelve como objeto Date
   * @param value Valor a verificar
   * @param defaultValue Valor por defecto si no es una fecha válida
   * @returns Objeto Date o el valor por defecto
   */
  static toValidDate(
    value: any,
    defaultValue: Date | null = null,
  ): Date | null {
    if (!value) {
      return defaultValue;
    }

    try {
      const date = new Date(value);

      // Verificar si la fecha es válida
      if (isNaN(date.getTime())) {
        return defaultValue;
      }

      return date;
    } catch (error) {
      console.error(`Error al convertir a fecha: ${value}`, error);
      return defaultValue;
    }
  }

  /**
   * Calcula la diferencia en días entre dos fechas
   * @param date1 Primera fecha
   * @param date2 Segunda fecha
   * @returns Número de días de diferencia o null si alguna fecha no es válida
   */
  static daysDifference(date1: any, date2: any): number | null {
    const validDate1 = this.toValidDate(date1);
    const validDate2 = this.toValidDate(date2);

    if (!validDate1 || !validDate2) {
      return null;
    }

    const diffTime = Math.abs(validDate2.getTime() - validDate1.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  /**
   * Formatea una fecha como string ISO sin componente de tiempo
   * @param date Fecha a formatear
   * @returns String ISO o null si la fecha no es válida
   */
  static formatDateOnly(date: any): string | null {
    const validDate = this.toValidDate(date);

    if (!validDate) {
      return null;
    }

    return validDate.toISOString().split('T')[0];
  }
}
