"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EditorialController = void 0;
const common_1 = require("@nestjs/common");
const editorial_service_1 = require("./editorial.service");
const create_editorial_dto_1 = require("./dto/create-editorial.dto");
const update_editorial_dto_1 = require("./dto/update-editorial.dto");
const editorial_read_model_1 = require("./read-models/editorial.read-model");
let EditorialController = class EditorialController {
    constructor(editorialService, editorialReadModel) {
        this.editorialService = editorialService;
        this.editorialReadModel = editorialReadModel;
    }
    async create(createEditorialDto) {
        return this.editorialService.create(createEditorialDto);
    }
    async findAll(nombre) {
        if (nombre) {
            return this.editorialService.findByNombre(nombre);
        }
        return this.editorialService.findAll();
    }
    async findWithLibros() {
        return this.editorialService.findWithLibros();
    }
    async search(query) {
        return this.editorialService.search(query);
    }
    async getEditorialesPopulares(limit) {
        return this.editorialService.getEditorialesPopulares(limit);
    }
    async findOne(id) {
        return this.editorialService.findOne(id);
    }
    async update(id, updateEditorialDto) {
        return this.editorialService.update(id, updateEditorialDto);
    }
    async remove(id) {
        return this.editorialService.remove(id);
    }
};
exports.EditorialController = EditorialController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_editorial_dto_1.CreateEditorialDto]),
    __metadata("design:returntype", Promise)
], EditorialController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('nombre')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EditorialController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('con-libros'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EditorialController.prototype, "findWithLibros", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EditorialController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('populares'),
    __param(0, (0, common_1.Query)('limit', new common_1.DefaultValuePipe(10), common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EditorialController.prototype, "getEditorialesPopulares", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EditorialController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_editorial_dto_1.UpdateEditorialDto]),
    __metadata("design:returntype", Promise)
], EditorialController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EditorialController.prototype, "remove", null);
exports.EditorialController = EditorialController = __decorate([
    (0, common_1.Controller)('editoriales'),
    __metadata("design:paramtypes", [editorial_service_1.EditorialService,
        editorial_read_model_1.EditorialReadModel])
], EditorialController);
//# sourceMappingURL=editorial.controller.js.map