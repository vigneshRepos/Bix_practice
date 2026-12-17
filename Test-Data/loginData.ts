export interface LoginData {
    testName: string;
    username: string;
    password: string;
    expectedResult: string;
}

export const loginTestData: LoginData[] = [

    {
        testName: 'Valid Login',
        username: 'STU-00015',
        password: 'Gunavicky@223',
        expectedResult: 'success'
    },
    

    {
        testName: 'Invalid Username',
        username: 'INVALID-USER',
        password: 'Test@123',
        expectedResult: 'failure'
    },

    {
        testName: 'Invalid Password',
        username: 'STU-00015',
        password: 'WrongPassword@123',
        expectedResult: 'failure'
    },

    {
        testName: 'Invalid Username and Password',
        username: 'INVALID-USER',
        password: 'WrongPassword@123',
        expectedResult: 'failure'
    },
     {
        testName: 'Valid Logind',
        username: 'STU-00015',
        password: 'Gunavicky@223',
        expectedResult: 'success'
    },
    

    {
        testName: 'Invalid Usernamed',
        username: 'INVALID-USER',
        password: 'Test@123',
        expectedResult: 'failure'
    },

    {
        testName: 'Invalid Passwordd',
        username: 'STU-00015',
        password: 'WrongPassword@123',
        expectedResult: 'failure'
    },

    {
        testName: 'Invalid Username and Passwordd',
        username: 'INVALID-USER',
        password: 'WrongPassword@123',
        expectedResult: 'failure'
    }

];