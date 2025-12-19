import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { MockAuthGuard } from '../auth/guards/mock-auth.guard';
import type { MockAuthUser } from '../auth/guards/mock-auth.guard';
import { ParseObjectIdPipe } from '../common/pipes/parse-objectid.pipe';
import { CreateHoagieDto } from './dto/create-hoagie.dto';
import { HoagiesService } from './hoagies.service';

@ApiTags('hoagies')
@Controller('hoagies')
export class HoagiesController {
  constructor(private readonly hoagiesService: HoagiesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a hoagie' })
  @ApiBearerAuth()
  @UseGuards(MockAuthGuard)
  create(@Body() dto: CreateHoagieDto, @CurrentUser() user: MockAuthUser) {
    return this.hoagiesService.create(dto, user._id);
  }

  @Get()
  @ApiOperation({ summary: 'List hoagies (paginated) with commentCount + creator populated' })
  findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.hoagiesService.findAll({ page, limit });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get hoagie detail (creator populated + commentCount)' })
  findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.hoagiesService.findOne(id);
  }
}


