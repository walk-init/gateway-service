import { Controller, Get } from '@nestjs/common'
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger'
import { Public } from '@shared/decorators'

import { HealthResponse } from './dto/response'

@Controller()
export class AppController {
	@ApiOperation({
		summary: 'Welcome to the Gateway Service',
		description: 'This is the welcome message for the Gateway Service'
	})
	@Public()
	@Get()
	public getHello() {
		return 'Hello World'
	}

	@ApiOperation({
		summary: 'Health check',
		description: 'This is the health check for the Gateway Service'
	})
	@ApiOkResponse({
		description: 'The health of the Gateway Service',
		type: HealthResponse
	})
	@Public()
	@Get('health')
	public getHealth() {
		return {
			status: 'healthy'
		}
	}
}
