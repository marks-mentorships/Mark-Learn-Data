// size: 2480x3508
// out: cheatsheets/terraform/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the Terraform commands and blocks of the course on one page, in course order.
csSheet({title:'Terraform',slug:'terraform',sub:'Terraform 1.11 or newer (below 2). practice on your computer: files, Docker, LocalStack.',boxes:[
  {title:'write, plan, apply',items:[
    ['terraform init','prepare the folder, fetch providers'],
    ['terraform fmt','line up the layout of .tf files'],
    ['terraform validate','find mistakes in code (init first)'],
    ['terraform plan','changes: + add ~ change - destroy -/+ replace'],
    ['terraform apply','show the plan, ask, do it. type yes'],
    ['terraform destroy','DELETES all this folder made. no undo'],
  ]},
  {title:'state and renaming',items:[
    ['terraform state list','every address Terraform remembers'],
    [['terraform state show \\','  \'local_file.note["a"]\''],'one resource. quote addresses with [ ]'],
    [['moved {','  from = random_integer.port','  to   = random_integer.warehouse_port','}'],'rename without destroy and create'],
    [['removed {','  from = local_file.notes','  lifecycle { destroy = false }','}'],'forget it, keep it. delete its resource block'],
  ]},
  {title:'values and copies',items:[
    [['variable "city" {','  type    = string','  default = "Hanoi"','}'],'an input. read: var.city or "${var.city}"'],
    ['terraform plan -var-file=prod.tfvars','values from a file. one state per env'],
    ['terraform output -raw report_file','print only the value of one output'],
    [['for_each = toset(["Hanoi", "Hue"])'],'in a resource: one copy each, see each.key'],
  ]},
  {title:'protect and reuse',items:[
    [['lifecycle {','  prevent_destroy = true','  ignore_changes  = [restart]','}'],'in a resource: no destroy, keep restart edits'],
    [['module "listings" {','  source = "./modules/dataset"','  name   = "listings"','  owner  = "Hoa"','}'],'run init again. read module.listings.path'],
  ]},
  {title:'data lake on S3 (LocalStack)',items:[
    [['resource "aws_s3_object" "fees" {','  bucket = aws_s3_bucket.demo.id','  key    = "bronze/config/fees.csv"','  source = "config/fees.csv"','  etag   = filemd5("config/fees.csv")','}'],'upload a file. etag notices edits'],
    [['arn:aws:s3:::homestay-lake','arn:aws:s3:::homestay-lake/gold/*'],'s3:ListBucket needs line 1, GetObject line 2','apart'],
  ]},
  {title:'import, drift, shared state',items:[
    [['import {','  to = aws_s3_bucket.reports','  id = "homestay-lesson8-reports"','}'],'adopt a real thing. write its resource too'],
    ['terraform plan -refresh-only','show what changed outside Terraform'],
    [['backend "s3" {','  bucket       = "homestay-tfstate"','  key          = "lake/terraform.tfstate"','  region       = "us-east-1"','  use_lockfile = true','}'],'inside terraform { }: shared, locked state'],
    ['terraform init -migrate-state','after adding it: copies your state there'],
    ['terraform force-unlock LOCK_ID','only when nobody is still working'],
  ]},
  {title:'put it together: check, save the plan, review it, apply it',wide:true,items:[
    [['terraform fmt -check -recursive && terraform validate && terraform test','terraform plan -out=release.tfplan && terraform show release.tfplan','terraform apply release.tfplan   # exactly that file, no question asked'],'run init first. a plan file can hold secrets: never commit it','apart'],
  ]},
]});
