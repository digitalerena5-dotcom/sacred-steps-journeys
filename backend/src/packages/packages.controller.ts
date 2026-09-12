import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PackagesService } from './packages.service';
import { CreatePackageDto } from './dto/create-package.dto';
import { UpdatePricingDto } from './dto/update-pricing.dto';
import { PackageQueryDto } from './dto/package-query.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role, PackageType, PackageStatus } from '../common/enums';

@Controller()
export class PackagesController {
  constructor(private readonly packagesService: PackagesService) {}

  // ---------------- PUBLIC FRONTEND ENDPOINTS ----------------
  @Get('packages')
  async getPublicPackages(@Query() query: PackageQueryDto) {
    return this.packagesService.findPublic(query);
  }

  @Get('packages/:id')
  async getPublicPackage(@Param('id') id: string) {
    return this.packagesService.findOne(id);
  }

  @Get('hajj-packages')
  async getHajjPackages(@Query() query: PackageQueryDto) {
    query.type = PackageType.HAJJ;
    return this.packagesService.findPublic(query);
  }

  @Get('umrah-packages')
  async getUmrahPackages(@Query() query: PackageQueryDto) {
    query.type = PackageType.UMRAH;
    return this.packagesService.findPublic(query);
  }

  // ---------------- PROTECTED ERP ADMIN ENDPOINTS ----------------
  @Get('admin/packages')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.STAFF)
  async getAdminPackages(@Query() query: PackageQueryDto) {
    return this.packagesService.findAdmin(query);
  }

  @Post('admin/packages')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  async createPackage(
    @Body() dto: CreatePackageDto,
    @CurrentUser() user: any,
  ) {
    return this.packagesService.create(dto, user?.id);
  }

  @Put('admin/packages/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  async updatePackage(
    @Param('id') id: string,
    @Body() dto: Partial<CreatePackageDto>,
    @CurrentUser() user: any,
  ) {
    return this.packagesService.update(id, dto, user?.id);
  }

  @Patch('admin/packages/:id/pricing')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  async updatePricing(
    @Param('id') id: string,
    @Body() dto: UpdatePricingDto,
    @CurrentUser() user: any,
  ) {
    return this.packagesService.updatePricing(id, dto, user?.id);
  }

  @Patch('admin/packages/:id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  async updateStatus(
    @Param('id') id: string,
    @Body() body: { status?: PackageStatus; isAvailable?: boolean; isFeatured?: boolean },
    @CurrentUser() user: any,
  ) {
    return this.packagesService.updateStatus(id, body, user?.id);
  }

  @Delete('admin/packages/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  async deletePackage(
    @Param('id') id: string,
    @CurrentUser() user: any,
  ) {
    return this.packagesService.remove(id, user?.id);
  }
}
