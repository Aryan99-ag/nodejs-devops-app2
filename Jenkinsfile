pipeline {
    agent any

    stages {

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t nodeapp .'
            }
        }

        stage('Remove Old Container') {
            steps {
                sh 'docker rm -f nodeapp-container || true'
            }
        }

        stage('Run Container') {
            steps {
                sh '''
                docker run -d \
                --name nodeapp-container \
                -p 3000:3000 \
                nodeapp
                '''
            }
        }
    }
}
