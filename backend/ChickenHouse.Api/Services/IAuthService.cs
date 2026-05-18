using ChickenHouse.Api.DTOs;

namespace ChickenHouse.Api.Services;

public interface IAuthService
{
    Task<LoginResponse?> LoginAsync(LoginRequest request);
}
