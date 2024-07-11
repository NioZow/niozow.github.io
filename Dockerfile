FROM debian:latest

RUN apt-get update && apt-get upgrade -y
RUN apt-get install ruby-full build-essential zlib1g-dev -y
RUN gem install jekyll bundler
