"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEjemplarDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_ejemplar_dto_1 = require("./create-ejemplar.dto");
class UpdateEjemplarDto extends (0, mapped_types_1.PartialType)(create_ejemplar_dto_1.CreateEjemplarDto) {
}
exports.UpdateEjemplarDto = UpdateEjemplarDto;
//# sourceMappingURL=update-ejemplar.dto.js.map