import { Body, Controller, Get, Post } from '@nestjs/common'
import { ApiBearerAuth, ApiOkResponse, ApiOperation } from '@nestjs/swagger'
import { CurrentUser, Protected } from '@shared/decorators'
import { lastValueFrom } from 'rxjs'

import { AccountClientGrpc } from './account.grpc'
import {
	ChangeEmailResponse,
	ChangePhoneResponse,
	ConfirmEmailChangeRequest,
	ConfirmPhoneChangeRequest,
	GetAccountHttpResponse,
	InitEmailChangeRequest,
	InitPhoneChangeRequest
} from './dto'

@Protected()
@ApiBearerAuth()
@Controller('account')
export class AccountController {
	constructor(private readonly accountClientGrpc: AccountClientGrpc) {}

	@ApiOperation({
		summary: 'Get current account',
		description: 'Returns the account of the authenticated user'
	})
	@ApiOkResponse({
		description: 'Current account',
		type: GetAccountHttpResponse
	})
	@Get()
	public getAccount(@CurrentUser('id') id: string) {
		return lastValueFrom(this.accountClientGrpc.getAccount({ id }))
	}

	@ApiOperation({
		summary: 'Init email change',
		description:
			'Initiates the email change process for the authenticated user'
	})
	@ApiOkResponse({
		description: 'Email change initiated',
		type: ChangeEmailResponse
	})
	@Post('email/init')
	public initEmailChange(
		@CurrentUser('id') id: string,
		@Body() body: InitEmailChangeRequest
	) {
		return lastValueFrom(
			this.accountClientGrpc.initEmailChange({
				...body,
				userId: id
			})
		)
	}

	@ApiOperation({
		summary: 'Init phone change',
		description:
			'Initiates the phone change process for the authenticated user'
	})
	@ApiOkResponse({
		description: 'Phone change initiated',
		type: ChangePhoneResponse
	})
	@Post('phone/init')
	public initPhoneChange(
		@CurrentUser('id') id: string,
		@Body() body: InitPhoneChangeRequest
	) {
		return lastValueFrom(
			this.accountClientGrpc.initPhoneChange({
				...body,
				userId: id
			})
		)
	}

	@ApiOperation({
		summary: 'Confirm email change',
		description:
			'Confirms the email change process for the authenticated user'
	})
	@ApiOkResponse({
		description: 'Email change confirmed',
		type: ChangeEmailResponse
	})
	@Post('email/confirm')
	public confirmEmailChange(
		@CurrentUser('id') id: string,
		@Body() body: ConfirmEmailChangeRequest
	) {
		return lastValueFrom(
			this.accountClientGrpc.confirmEmailChange({
				...body,
				userId: id
			})
		)
	}

	@ApiOperation({
		summary: 'Confirm phone change',
		description:
			'Confirms the phone change process for the authenticated user'
	})
	@ApiOkResponse({
		description: 'Phone change confirmed',
		type: ChangePhoneResponse
	})
	@Post('phone/confirm')
	public confirmPhoneChange(
		@CurrentUser('id') id: string,
		@Body() body: ConfirmPhoneChangeRequest
	) {
		return lastValueFrom(
			this.accountClientGrpc.confirmPhoneChange({
				...body,
				userId: id
			})
		)
	}
}
