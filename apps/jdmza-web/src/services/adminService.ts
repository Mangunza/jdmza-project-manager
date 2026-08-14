/*
File name: adminService.js
Description: This file handles all service related to Admin.
Author: Johnny Durão Mangunza
Created Date: 25-07-2026 
*/

/*
Function Name: adminLogin
Description: Fetches admin data from the API.
Parameters: email (string)
Parameters: password (string)
returns:

*/

export interface AdminLoginData {
  email: string;
  password: string;
}

export async function adminLogin(
  data: AdminLoginData
): Promise<void> {
  console.log("Admin login:", data.email);
}