pipeline {
    agent any

    stages {
        stage('Clone') {
            steps {
                git 'https://github.com/your-repo/crud-app.git'
            }
        }

        stage('Build') {
            steps {
                sh 'docker build -t crud-app .'
            }
        }

        stage('Run') {
            steps {
                sh 'docker-compose up -d'
            }
        }
    }
}