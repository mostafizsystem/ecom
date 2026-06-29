pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Stop Existing Containers') {
            steps {
                sh 'docker compose down || true'
            }
        }

        stage('Build Images') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker compose up -d'
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    sleep 10
                    docker compose ps
                    curl -f http://localhost:5000/health || (echo "Backend health check failed" && exit 1)
                '''
            }
        }
    }

    post {
        success {
            echo 'Deployment succeeded. Frontend: http://<server-ip>:3000  Backend: http://<server-ip>:5000'
        }
        failure {
            sh 'docker compose logs --tail=100 || true'
        }
    }
}
