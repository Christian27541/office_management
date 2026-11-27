@echo off
set MAVEN_PROJECTBASEDIR=%~dp0
if "%MAVEN_PROJECTBASEDIR%"=="" set MAVEN_PROJECTBASEDIR=.
set WRAPPER_PROPERTIES="%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.properties"
for /f "tokens=1,* delims==" %%A in ('findstr /B "distributionUrl=" %WRAPPER_PROPERTIES%') do set DISTRIBUTION_URL=%%B
set MAVEN_VERSION=3.9.11
set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-%MAVEN_VERSION%
set MAVEN_EXE=%MAVEN_HOME%\bin\mvn.cmd
if not exist "%MAVEN_EXE%" (
  if not exist "%MAVEN_HOME%" mkdir "%MAVEN_HOME%"
  powershell -NoProfile -ExecutionPolicy Bypass -Command "$zip=Join-Path $env:TEMP 'apache-maven.zip'; Invoke-WebRequest -Uri '%DISTRIBUTION_URL%' -OutFile $zip; Expand-Archive -Path $zip -DestinationPath '%MAVEN_HOME%' -Force; Move-Item -Path (Join-Path '%MAVEN_HOME%' 'apache-maven-%MAVEN_VERSION%\\*') -Destination '%MAVEN_HOME%' -Force; Remove-Item (Join-Path '%MAVEN_HOME%' 'apache-maven-%MAVEN_VERSION%') -Recurse -Force; Remove-Item $zip"
)
call "%MAVEN_EXE%" %*
