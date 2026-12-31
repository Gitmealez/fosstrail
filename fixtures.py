from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED
from pathlib import Path
import json
x=Path('checks.js').read_text().split('=',1)[1].strip().rstrip(';')
routes=json.loads(x)
Path('checks.json').write_text(json.dumps(routes,indent=2,ensure_ascii=False))
base='http://schemas.openxmlformats.org/'
with ZipFile('example.docx','w',compression=ZIP_DEFLATED) as z:
 z.writestr('[Content_Types].xml',f'<Types xmlns="{base}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
 z.writestr('_rels/.rels',f'<Relationships xmlns="{base}package/2006/relationships"><Relationship Id="rId1" Type="{base}officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
 z.writestr('word/document.xml',f'<w:document xmlns:w="{base}wordprocessingml/2006/main"><w:body><w:p><w:r><w:t xml:space="preserve">FossTrail </w:t></w:r><w:ins w:id="1" w:author="FossTrail"><w:r><w:t>sample revision</w:t></w:r></w:ins></w:p><w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/></w:tblPr><w:tblGrid><w:gridCol w:w="3200"/></w:tblGrid><w:tr><w:tc><w:p><w:r><w:t>Test table</w:t></w:r></w:p></w:tc></w:tr></w:tbl><w:sectPr/></w:body></w:document>')
for name,files in [('sample.xlsm',{'xl/workbook.xml':'<w/>','xl/worksheets/sheet1.xml':'<c r="A1" t="b"/>','xl/vbaProject.bin':'inert marker'}),('sample.pptx',{'ppt/presentation.xml':'<p/>','ppt/slideMasters/slideMaster1.xml':'<p/>','ppt/slides/slide1.xml':'<p:grpSp/>'}),('plain.docx',{'word/document.xml':'<w:p/>'}),('huge.docx',{'word/document.xml':'x'*4500001})]:
 with ZipFile(name,'w',compression=ZIP_STORED if 'ppt' in name else ZIP_DEFLATED) as z:
  z.writestr('[Content_Types].xml','<Types/>')
  for path,val in files.items():z.writestr(path,val)
with ZipFile('two-totals.xlsx','w',compression=ZIP_DEFLATED) as z:
 ns=base+'spreadsheetml/2006/main'
 rel=base+'officeDocument/2006/relationships'
 z.writestr('[Content_Types].xml',f'<Types xmlns="{base}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>')
 z.writestr('_rels/.rels',f'<Relationships xmlns="{base}package/2006/relationships"><Relationship Id="rId1" Type="{rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>')
 z.writestr('xl/workbook.xml',f'<workbook xmlns="{ns}" xmlns:r="{rel}"><sheets><sheet name="Compare totals" sheetId="1" r:id="rId1"/></sheets><calcPr calcMode="auto" fullCalcOnLoad="1"/></workbook>')
 z.writestr('xl/_rels/workbook.xml.rels',f'<Relationships xmlns="{base}package/2006/relationships"><Relationship Id="rId1" Type="{rel}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>')
 z.writestr('xl/worksheets/sheet1.xml',f'<worksheet xmlns="{ns}"><cols><col min="1" max="2" width="30" customWidth="1"/></cols><sheetData><row r="1"><c r="A1" t="b"><v>1</v></c></row><row r="2"><c r="A2" t="b"><v>1</v></c></row><row r="3"><c r="A3"><f>SUM(A1,A2)</f></c><c r="B3" t="inlineStr"><is><t>SUM of cell references</t></is></c></row><row r="4"><c r="A4"><f>A1+A2</f></c><c r="B4" t="inlineStr"><is><t>Direct addition</t></is></c></row></sheetData></worksheet>')
