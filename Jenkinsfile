pipeline {
    agent any

    environment {
        COMPOSE_PROJECT_NAME = "fileshare"
        DOCKER_BUILDKIT      = "1"
    }

    stages {

        stage('1 - Git Checkout') {
            steps {
                echo '===== Stage 1: Git Checkout ====='
                checkout scm
                echo 'Source code checked out successfully.'
            }
        }

        stage('2 - Maven Build') {
            steps {
                echo '===== Stage 2: Maven Build ====='
                dir('backend') {
                    sh '''
                        docker run --rm \
                          -v "$PWD":/app \
                          -v maven-repo-cache:/root/.m2 \
                          -w /app \
                          maven:3.9-eclipse-temurin-17 \
                          mvn clean package -DskipTests -B
                    '''
                }
                echo 'JAR built successfully.'
            }
        }

        stage('3 - Docker Image Build') {
            steps {
                echo '===== Stage 3: Docker Image Build ====='
                sh 'docker compose build --no-cache backend frontend'
                echo 'Images built successfully.'
            }
        }

        stage('4 - Docker Compose Deploy') {
            steps {
                echo '===== Stage 4: Docker Compose Deploy ====='
                sh '''
                    docker compose down --remove-orphans || true
                    docker compose up -d
                    docker compose ps
                '''
                echo 'All services deployed.'
            }
        }
    }

    post {
        success { echo '✅ BUILD SUCCESS — http://localhost' }
        failure {
            sh 'docker compose logs --tail=50 || true'
            echo '❌ BUILD FAILED — see logs above.'
        }
    }
}
