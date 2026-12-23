pipeline {

    agent any

    options{
        timestamps()
        timeout(time : 30 , unit : "MINUTES")
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node dependencies'
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers'){
            steps {
                echo 'Installing Playwright Chromium'
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Automation Tests') {
            steps {
                echo 'Executing Playwright tests'
                bat 'npx playwright test login.spec.ts'
            }
        }


    }
    post{
        always{
            echo 'test always run'
        }
        success {
            echo 'Pipeline Executed Successfully'
        }

        failure {
            echo 'Pipeline Executed Failed'
        }
    }

}