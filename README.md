# My CDK Pipeline Project

This project implements a complete CI/CD pipeline using AWS CDK and GitHub Actions. It includes:

- **GitHub-based CI/CD Pipeline**: Automated deployment using GitHub Actions
- **Sample Application**: S3 static website hosting and Lambda function
- **Multi-stage deployment**: Separate environments for testing and production
- **Comprehensive testing**: Unit tests for infrastructure

## Architecture

The pipeline consists of:

1. **Pipeline Stack** (`MyPipelineStack`): Contains the GitHub Actions workflow configuration
2. **Application Stage** (`ApplicationStage`): Groups related application stacks
3. **Application Stack** (`ApplicationStack`): Contains the actual AWS resources

### Resources Created

- **S3 Bucket**: For static website hosting with public read access
- **Lambda Function**: Simple "Hello World" function with Node.js runtime
- **Outputs**: Website URL and Lambda function ARN

## Setup Instructions

### Prerequisites

- AWS CLI configured with appropriate credentials
- Node.js 18+ and npm installed
- CDK CLI installed: `npm install -g aws-cdk`

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Run tests:
   ```bash
   npm run test
   ```

4. Synthesize CloudFormation templates:
   ```bash
   npx cdk synth
   ```

### GitHub Actions Setup

To use the GitHub Actions pipeline:

1. **Configure AWS Credentials**: Set up GitHub secrets for AWS authentication:
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`
   - `AWS_DEFAULT_REGION` (optional, defaults to us-east-1)

2. **Push to GitHub**: The pipeline will automatically trigger on pushes to the main branch

3. **Deploy**: The pipeline will automatically deploy to your AWS account

### Manual Deployment

For manual deployment without GitHub Actions:

```bash
# Deploy the pipeline stack
npx cdk deploy MyPipelineStack

# Deploy application directly (for testing)
npx cdk deploy ApplicationStack
```

## Useful Commands

* `npm run build`   - Compile TypeScript to JavaScript
* `npm run watch`   - Watch for changes and compile automatically
* `npm run test`    - Run Jest unit tests
* `npx cdk deploy`  - Deploy stacks to AWS account
* `npx cdk diff`    - Compare deployed stack with current state
* `npx cdk synth`   - Generate CloudFormation templates
* `npx cdk destroy` - Remove stacks from AWS account

## Customization

### Adding Resources

Modify `ApplicationStack` in `lib/my-pipeline-stack.ts` to add your own AWS resources:

```typescript
// Add your resources here
const myResource = new cdk.aws_s3.Bucket(this, 'MyBucket', {
  // configuration
});
```

### Environment Configuration

Update the environment settings in `bin/my-pipeline.ts`:

```typescript
new MyPipelineStack(app, 'MyPipelineStack', {
  env: {
    account: 'YOUR_ACCOUNT_ID',
    region: 'YOUR_PREFERRED_REGION',
  },
});
```

### Pipeline Stages

Add additional stages for different environments:

```typescript
// In MyPipelineStack constructor
const devStage = new ApplicationStage(this, 'Development', {
  env: { account: 'DEV_ACCOUNT', region: 'us-east-1' },
});

const prodStage = new ApplicationStage(this, 'Production', {
  env: { account: 'PROD_ACCOUNT', region: 'us-east-1' },
});

pipeline.addStage(devStage);
pipeline.addStage(prodStage);
```

## Testing

The project includes comprehensive tests in `test/my-pipeline.test.ts`:

- Pipeline stack structure validation
- Application resource creation verification
- Output validation

Run tests with: `npm test`

## Troubleshooting

### Common Issues

1. **Authentication Errors**: Ensure AWS credentials are properly configured
2. **Permission Issues**: Verify your AWS user/role has necessary CDK permissions
3. **Region Conflicts**: Make sure all resources are in the same region

### GitHub Actions Issues

1. **Missing Secrets**: Verify AWS credentials are set in GitHub repository secrets
2. **Permission Denied**: Ensure the AWS credentials have sufficient permissions for CDK operations

## License

This project is licensed under the MIT License.
