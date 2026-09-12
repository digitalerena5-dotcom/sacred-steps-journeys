import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { FlightsService } from './flights.service';
import { CreateFlightDto } from './dto/create-flight.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role } from '../common/enums';

@Controller('flights')
export class FlightsController {
  constructor(private readonly flightsService: FlightsService) {}

  @Get()
  async findAll(@Query() query: any) {
    return this.flightsService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.flightsService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  async create(@Body() dto: CreateFlightDto, @CurrentUser() user: any) {
    return this.flightsService.create(dto, user?.id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  async update(
    @Param('id') id: string,
    @Body() dto: Partial<CreateFlightDto>,
    @CurrentUser() user: any,
  ) {
    return this.flightsService.update(id, dto, user?.id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  async remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.flightsService.remove(id, user?.id);
  }

  @Post('link-package')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  async linkPackage(
    @Body() body: { packageId: string; flightId: string },
    @CurrentUser() user: any,
  ) {
    return this.flightsService.linkToPackage(body.packageId, body.flightId, user?.id);
  }

  @Post('unlink-package')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  async unlinkPackage(
    @Body() body: { packageId: string; flightId: string },
    @CurrentUser() user: any,
  ) {
    return this.flightsService.unlinkFromPackage(body.packageId, body.flightId, user?.id);
  }
}
