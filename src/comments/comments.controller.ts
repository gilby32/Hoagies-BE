import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { MockAuthGuard } from '../auth/guards/mock-auth.guard';
import type { MockAuthUser } from '../auth/guards/mock-auth.guard';
import { CreateCommentDto } from './dto/create-comment.dto';
import { CommentsService } from './comments.service';

@ApiTags('comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a comment' })
  @ApiBearerAuth()
  @UseGuards(MockAuthGuard)
  create(@Body() dto: CreateCommentDto, @CurrentUser() user: MockAuthUser) {
    return this.commentsService.create(dto, user._id);
  }

  @Get()
  @ApiOperation({ summary: 'List comments (optionally filtered by hoagieId)' })
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('hoagieId') hoagieId?: string,
  ) {
    return this.commentsService.findAll({ page, limit, hoagieId });
  }
}


