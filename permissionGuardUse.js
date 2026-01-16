//  // Example 1: Single permission check
//  @Post('schedule')
//  @UseGuards(BoardAuthGuard, PermissionGuard) // Authentication first, then authorization
//  @RequirePermissions({ permissions: [Permission.EXAM_SCHEDULE] })
//  async scheduleExam(@Body() dto: ScheduleExamDto) {
//    // Only users with EXAM:SCHEDULE permission can access
//  }

//  // Example 2: Multiple permissions (OR logic - needs at least one)
//  @Post('create')
//  @UseGuards(BoardAuthGuard, PermissionGuard)
//  @RequirePermissions({
//    permissions: [Permission.EXAM_CREATE, Permission.EXAM_SCHEDULE]
//  })
//  async createExam(@Body() dto: CreateExamDto) {
//    // User needs either EXAM:CREATE OR EXAM:SCHEDULE
//  }

//  // Example 3: Multiple permissions (AND logic - needs all)
//  @Post('center/allocate')
//  @UseGuards(BoardAuthGuard, PermissionGuard)
//  @RequirePermissions({
//    requireAll: [Permission.EXAM_READ, Permission.CENTER_ALLOCATE]
//  })
//  async allocateCenter(@Body() dto: AllocateCenterDto) {
//    // User needs BOTH EXAM:READ AND CENTER:ALLOCATE
//  }

//  // Example 4: Custom error message
//  @Delete(':id')
//  @UseGuards(BoardAuthGuard, PermissionGuard)
//  @RequirePermissions({
//    permissions: [Permission.EXAM_DELETE],
//    errorMessage: 'You are not authorized to delete exams.'
//  })
//  async deleteExam(@Param('id') id: string) {
//    // Custom error message on permission denial
//  }

// import { PermissionModule } from 'src/common/permission/permission.module';

// @Module({
//   imports: [PermissionModule],
//   // ... rest of module
// })
// export class ExamBoardModule {}
