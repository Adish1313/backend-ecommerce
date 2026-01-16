

export interface AdminServiceClient {
    getBlogsList(request: any);
    getSocialMediaList(request: any);
    setFee(request: any);
    getAdminBankAccount(request: any);
    getAllCurrencies(request: any);
    getWithdrawsLimitList(request: any);
    getDefultCurrencyConversions(request: any);
}
