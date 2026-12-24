# Experimental flow evidence register

The pinned shared source references below the follow-up section were reused from Pilot #007 for unchanged flow facts. Their prior adjudication text is excluded.

## Targeted follow-up

- [src/client/CodeBeam.UltimateAuth.Client/Services/Abstractions/IUserClient.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/client/CodeBeam.UltimateAuth.Client/Services/Abstractions/IUserClient.cs#L91-L207)
- [src/CodeBeam.UltimateAuth.Core/Contracts/Common/UAuthResult.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/CodeBeam.UltimateAuth.Core/Contracts/Common/UAuthResult.cs#L3-L36)
- [src/users/CodeBeam.UltimateAuth.Users.Contracts/Responses/UserDeleteResult.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/users/CodeBeam.UltimateAuth.Users.Contracts/Responses/UserDeleteResult.cs#L5-L33)
- [src/client/CodeBeam.UltimateAuth.Client/Infrastructure/UAuthResultMapper.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/client/CodeBeam.UltimateAuth.Client/Infrastructure/UAuthResultMapper.cs#L12-L86)
- [src/users/CodeBeam.UltimateAuth.Users.Reference/Services/UserApplicationService.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/users/CodeBeam.UltimateAuth.Users.Reference/Services/UserApplicationService.cs#L1452-L1467)
- [src/CodeBeam.UltimateAuth.Server/Options/UAuthSoftDeleteOptions.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/CodeBeam.UltimateAuth.Server/Options/UAuthSoftDeleteOptions.cs#L12-L21)
- [src/persistence/CodeBeam.UltimateAuth.EntityFrameworkCore/Extensions/ServiceCollectionExtensions.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/persistence/CodeBeam.UltimateAuth.EntityFrameworkCore/Extensions/ServiceCollectionExtensions.cs#L8-L15)
- [src/persistence/CodeBeam.UltimateAuth.InMemory/Extensions/ServiceCollectionExtensions.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/persistence/CodeBeam.UltimateAuth.InMemory/Extensions/ServiceCollectionExtensions.cs#L8-L16)
- [src/authorization/CodeBeam.UltimateAuth.Authorization.Reference/Extensions/ServiceCollectionExtensions.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/authorization/CodeBeam.UltimateAuth.Authorization.Reference/Extensions/ServiceCollectionExtensions.cs#L15-L22)
- [src/credentials/CodeBeam.UltimateAuth.Credentials.Reference/Extensions/ServiceCollectionExtensions.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/credentials/CodeBeam.UltimateAuth.Credentials.Reference/Extensions/ServiceCollectionExtensions.cs#L13-L20)

- IDN-02-Q-002 · Lab establishes membership and role after base account creation. It is unclear which first participation decisions require those prerequisites and which reference activation routes require independent prerequisites. C-006 establishes route availability only. Checked host registration and sandbox access policy after creation flow. Membership gating is evidenced for selected operations.
- IDN-02-Q-004 · Both stores enforce versioned writes. The in-memory coordinator and relational executor establish transaction mechanisms, but the scoped interactions and provider abort mapping are not complete enough to exclude 2 or establish 3 or 4.
- IDN-02-Q-005 · A status write and selected status-aware authorization decisions are established. The retained consumer inventory and effective enforcement window are open for the material session and stateless boundaries. Followed the ASP.NET handler through HubValidated selection, effective status and inactive endpoint allowance.
- IDN-02-Q-006 · Primary cutoff is enforced. The command invokes known authorization and credential hooks and purges profile, identifier and authentication records. Lab audit records belong to the demonstration host and supply no framework deficiency. Closure of the product-controlled copy inventory and retention duties remains unresolved.
- IDN-02-E-001 · Each boundary exposes a direct single operation with a known intended account and effect. SDK operation names, route handlers and distinct result contracts establish what the callable task does. Rejections or unavailable outcomes leave the consuming actor to derive a next action so the demonstrated workflow maturity is 2. The stale SDK guide remains a documented defect. The ordinary actor-owned selection, confirmation and error display do not constitute multi-operation orchestration.

## Reused flow citations

### F1 Creation and authority

- [src/users/CodeBeam.UltimateAuth.Users.Reference/Services/UserApplicationService.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/users/CodeBeam.UltimateAuth.Users.Reference/Services/UserApplicationService.cs#L79-L200)
- [src/CodeBeam.UltimateAuth.Server/Infrastructure/Orchestrator/UAuthAccessOrchestrator.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/CodeBeam.UltimateAuth.Server/Infrastructure/Orchestrator/UAuthAccessOrchestrator.cs#L22-L54)
- [apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Services/LabRegistrationService.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Services/LabRegistrationService.cs#L16-L94)
- [apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Services/LabUserProvisioningService.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Services/LabUserProvisioningService.cs#L24-L118)

### F2 Activation

- [src/users/CodeBeam.UltimateAuth.Users.Reference/Domain/UserLifecycle.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/users/CodeBeam.UltimateAuth.Users.Reference/Domain/UserLifecycle.cs#L1-L110)
- [apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Policy/SandboxUAuthAccessPolicy.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Policy/SandboxUAuthAccessPolicy.cs#L54-L96)
- [apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Services/SandboxAccessService.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Services/SandboxAccessService.cs#L23-L65)

### F3 Status and concurrent writes

- [src/CodeBeam.UltimateAuth.Server/Endpoints/UAuthEndpointRegistrar.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/CodeBeam.UltimateAuth.Server/Endpoints/UAuthEndpointRegistrar.cs#L216-L275)
- [src/users/CodeBeam.UltimateAuth.Users.Reference/Services/UserApplicationService.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/users/CodeBeam.UltimateAuth.Users.Reference/Services/UserApplicationService.cs#L202-L250)
- [src/users/CodeBeam.UltimateAuth.Users.Reference/Endpoints/UserEndpointHandler.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/users/CodeBeam.UltimateAuth.Users.Reference/Endpoints/UserEndpointHandler.cs#L118-L163)
- [src/users/CodeBeam.UltimateAuth.Users.EntityFrameworkCore/Data/UAuthUsersModelBuilder.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/users/CodeBeam.UltimateAuth.Users.EntityFrameworkCore/Data/UAuthUsersModelBuilder.cs#L64-L95)
- [src/users/CodeBeam.UltimateAuth.Users.EntityFrameworkCore/Stores/EfCoreUserLifecycleStore.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/users/CodeBeam.UltimateAuth.Users.EntityFrameworkCore/Stores/EfCoreUserLifecycleStore.cs#L89-L162)
- [src/persistence/CodeBeam.UltimateAuth.InMemory/InMemoryVersionedStore.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/persistence/CodeBeam.UltimateAuth.InMemory/InMemoryVersionedStore.cs#L118-L230)
- [src/persistence/CodeBeam.UltimateAuth.InMemory/InMemoryUAuthAtomicExecutor.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/persistence/CodeBeam.UltimateAuth.InMemory/InMemoryUAuthAtomicExecutor.cs#L36-L69)
- [src/persistence/CodeBeam.UltimateAuth.EntityFrameworkCore/Infrastructure/EfCoreUAuthAtomicExecutor.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/persistence/CodeBeam.UltimateAuth.EntityFrameworkCore/Infrastructure/EfCoreUAuthAtomicExecutor.cs#L39-L82)
- [src/CodeBeam.UltimateAuth.Server/Extensions/UAuthExceptionHandlingExtensions.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/CodeBeam.UltimateAuth.Server/Extensions/UAuthExceptionHandlingExtensions.cs#L10-L47)
- [src/CodeBeam.UltimateAuth.Core/Errors/Runtime/UAuthConcurrencyException.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/CodeBeam.UltimateAuth.Core/Errors/Runtime/UAuthConcurrencyException.cs#L3-L12)

### F4 Restriction and participation

- [src/CodeBeam.UltimateAuth.Server/Authorization/AspNetCore/UAuthStatusAuthorizationResultHandler.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/CodeBeam.UltimateAuth.Server/Authorization/AspNetCore/UAuthStatusAuthorizationResultHandler.cs#L150-L217)
- [src/CodeBeam.UltimateAuth.Server/Flows/Login/LoginOrchestrator.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/CodeBeam.UltimateAuth.Server/Flows/Login/LoginOrchestrator.cs#L101-L162)

### F5 Disposition and restoration

- [src/users/CodeBeam.UltimateAuth.Users.Reference/Services/UserApplicationService.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/users/CodeBeam.UltimateAuth.Users.Reference/Services/UserApplicationService.cs#L252-L424)
- [src/users/CodeBeam.UltimateAuth.Users.Reference/Endpoints/UserEndpointHandler.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/users/CodeBeam.UltimateAuth.Users.Reference/Endpoints/UserEndpointHandler.cs#L236-L304)
- [apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Program.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Program.cs#L43-L113)
- [apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Services/SandboxUserService.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Services/SandboxUserService.cs#L261-L315)
- [apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Services/ActivityLogService.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Services/ActivityLogService.cs#L19-L43)
- [src/CodeBeam.UltimateAuth.Server/Stores/Auth/AuthArtifactCleanupService.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/CodeBeam.UltimateAuth.Server/Stores/Auth/AuthArtifactCleanupService.cs#L7-L39)

### F6 Operator interaction

- [apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Components/Pages/Dashboard/UsersPage.razor](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Components/Pages/Dashboard/UsersPage.razor#L478-L573)
- [apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Components/Pages/Dashboard/MyIdentityPage.razor](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/apps/identity-lab/CodeBeam.UltimateAuth.IdentityLab/Components/Pages/Dashboard/MyIdentityPage.razor#L605-L635)
- [samples/CodeBeam.UltimateAuth.Sample.Shared/Components/Dialogs/UsersDialog.razor.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/samples/CodeBeam.UltimateAuth.Sample.Shared/Components/Dialogs/UsersDialog.razor.cs#L235-L379)
- [samples/CodeBeam.UltimateAuth.Sample.Shared/Components/Dialogs/AccountStatusDialog.razor.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/samples/CodeBeam.UltimateAuth.Sample.Shared/Components/Dialogs/AccountStatusDialog.razor.cs#L120-L195)
- [src/client/CodeBeam.UltimateAuth.Client/Services/UAuthUserClient.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/client/CodeBeam.UltimateAuth.Client/Services/UAuthUserClient.cs#L48-L59)
- [src/client/CodeBeam.UltimateAuth.Client/Services/UAuthUserClient.cs](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/src/client/CodeBeam.UltimateAuth.Client/Services/UAuthUserClient.cs#L170-L217)
- [docs/content/client-sdk/user-management.md](https://github.com/CodeBeamOrg/UltimateAuth/blob/62ef229ac9c431fb45f2dcf4c494b09a50b03d87/docs/content/client-sdk/user-management.md#L1009-L1111)
