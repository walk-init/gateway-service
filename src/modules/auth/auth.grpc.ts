import { Injectable, OnModuleInit } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { InjectGrpcClient } from '@walkcat/common'
import {
	AuthServiceClient,
	RefreshTokenRequest,
	RefreshTokenResponse,
	SendOTPRequest,
	SendOTPResponse,
	VerifyOTPRequest,
	VerifyOTPResponse
} from '@walkcat/contracts/gen/auth'
import { Observable } from 'rxjs'

@Injectable()
export class AuthClientGrpc implements OnModuleInit {
	private authService!: AuthServiceClient

	public constructor(
		@InjectGrpcClient('AUTH_PACKAGE') private readonly client: ClientGrpc
	) {}

	public onModuleInit() {
		this.authService =
			this.client.getService<AuthServiceClient>('AuthService')
	}

	public sendOtp(request: SendOTPRequest): Observable<SendOTPResponse> {
		return this.authService.sendOtp(request)
	}

	public verifyOtp(request: VerifyOTPRequest): Observable<VerifyOTPResponse> {
		return this.authService.verifyOtp(request)
	}

	public refreshToken(
		request: RefreshTokenRequest
	): Observable<RefreshTokenResponse> {
		return this.authService.refreshToken(request)
	}
}
