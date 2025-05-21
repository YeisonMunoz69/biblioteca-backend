"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUbicacionDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_ubicacion_dto_1 = require("./create-ubicacion.dto");
class UpdateUbicacionDto extends (0, mapped_types_1.PartialType)(create_ubicacion_dto_1.CreateUbicacionDto) {
}
exports.UpdateUbicacionDto = UpdateUbicacionDto;
//# sourceMappingURL=update-ubicacion.dto.js.map