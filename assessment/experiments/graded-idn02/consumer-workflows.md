# Consumer workflow reconstructions

The actor is an authorized operator selecting a known account, or the signed-in account holder. The configured SDK exposes `IUAuthClient.Users` as `IUserClient`. The host supplies supported client registration, transport, authenticated context and user selection; the framework supplies the named methods, request routing and typed results. These excerpts are static analytical reconstructions. They were not compiled or executed.

## Administrator soft deletion

The application selects the `UserKey` and confirms recoverable deletion in its own presentation. The SDK method is `DeleteUserAsync(UserKey)` and returns `UAuthResult<UserDeleteResult>`. Both result layers matter.

```csharp
var result = await client.Users.DeleteUserAsync(selectedUserKey);
if (!result.IsSuccess || result.Value is not { IsSuccess: true })
{
    // Consumer presents the available rejection detail and decides the next action.
    var detail = result.ErrorText ?? result.Value?.FailureReason;
}
```

This invokes the admin delete handler and the recoverable deletion command. An already-deleted account can return successful disposition. A transport exception leaves commitment uncertain to the caller. The application should reconcile account state before deciding whether to repeat the request. That reconciliation is consumer behavior, not an SDK-provided disposition workflow. The shipped guide documents an extra request argument and mode that this method does not accept.

## Administrator purge

After the application confirms permanent deletion of the selected account, it calls `await client.Users.PurgeUserAsync(selectedUserKey)`. This returns `UAuthResult`. The product applies its deleted-state and minimum-age rule. A rejected response supplies status and available problem detail. The product return type does not carry a general recovery action, and a transport exception leaves the commit outcome uncertain to the consumer. The administrator must decide how to reconcile the reported state. The stale guide's hard-delete overload cannot be used.

## Self deletion

The signed-in user's account is the target. The consumer confirms account deletion and calls `await client.Users.DeleteMeAsync()`. This returns `UAuthResult`; the SDK emits its deletion event on success. A negative result or transport exception leaves user feedback and recovery guidance to the application. Lab member self-deletion adds a host membership check and reduces unsuccessful outcomes to a Boolean for its shared confirmation UI. That host logic is supporting evidence, not additional SDK functionality.

## Grounding

The exact anchors are `IUserClient.cs` 91, 96 and 207, `UAuthUserClient.cs` 48–59 and 170–217, `UAuthResult.cs` 3–36, `UserDeleteResult.cs` 5–35, and `UAuthResultMapper.cs` 12–86. See the pinned links in the [flow register](flow-evidence-register.md).
