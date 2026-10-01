export const KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
};

export class KeychainService {
  static async setAccessToken(token: string): Promise<void> {
    if (typeof window !== 'undefined') {
      localStorage.setItem(KEYS.ACCESS_TOKEN, token);
    }
  }

  static async getAccessToken(): Promise<string | null> {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(KEYS.ACCESS_TOKEN);
    }
    return null;
  }

  static async setRefreshToken(token: string): Promise<void> {
    if (typeof window !== 'undefined') {
      localStorage.setItem(KEYS.REFRESH_TOKEN, token);
    }
  }

  static async getRefreshToken(): Promise<string | null> {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(KEYS.REFRESH_TOKEN);
    }
    return null;
  }

  static async setAuthTokens(accessToken: string, refreshToken: string): Promise<void> {
    await Promise.all([
      this.setAccessToken(accessToken),
      this.setRefreshToken(refreshToken),
    ]);
  }

  static async getAuthTokens(): Promise<{ accessToken: string | null; refreshToken: string | null }> {
    const [accessToken, refreshToken] = await Promise.all([
      this.getAccessToken(),
      this.getRefreshToken(),
    ]);
    return { accessToken, refreshToken };
  }

  static async clearAuthTokens(): Promise<void> {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(KEYS.ACCESS_TOKEN);
      localStorage.removeItem(KEYS.REFRESH_TOKEN);
    }
  }
}

export default KeychainService;
