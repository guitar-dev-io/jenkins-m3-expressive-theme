# M3 Expressive Theme for Jenkins

[English](README.md)

ธีม Jenkins แนว Material 3 Expressive โทนสีนุ่ม ไม่แสบตา พร้อมหน้าหลัก Stage View หน้า build และ Console ที่อ่านง่ายขึ้น

*A low-glare Material 3 Expressive theme for Jenkins, with a workflow-style Stage View and a dashboard that surfaces failing jobs.*

![หน้าหลักในธีม M3 Sage Dark](docs/images/dashboard.png)

## มีอะไรบ้าง

- **หน้าหลัก:** กรอง job ตามสถานะ ค้นหาชื่อ และดูสรุปผลของแต่ละโฟลเดอร์ พร้อมลิงก์ไปที่ job ที่พัง
- **Stage View:** แต่ละ build เป็นการ์ด มีกล่อง stage เชื่อมกันแนว GitHub Actions
- **หน้า build:** แถบบนบอกสถานะด้วยสีและป้าย แยกข้อมูลเป็นการ์ด
- **Console:** แยกสี error, warning และผลสำเร็จ มีแถบหัวข้อคั่นแต่ละ stage
- **ใช้ได้กับทุกธีม:** หน้าตาแบบใหม่ดึงสีจากธีมที่เปิดอยู่ ไม่จำเป็นต้องใช้สี M3

## ภาพตัวอย่าง

### Stage View

![Stage View ในธีม M3 Sage Dark](docs/images/stage-view.png)

| M3 Sage Light | M3 Dusk Dark | Dark ของ Jenkins |
|---|---|---|
| ![Stage View ในธีม M3 Sage Light](docs/images/stage-view-light.png) | ![Stage View ในธีม M3 Dusk Dark](docs/images/stage-view-dusk.png) | ![Stage View ในธีม Dark ของ Jenkins](docs/images/stage-view-jenkins-dark.png) |

### หน้า build

![หน้า build ที่ล้มเหลว](docs/images/build.png)

### Console

![Console ที่แยกสี error และ warning](docs/images/console.png)

## สิ่งที่ต้องมี

- Jenkins **2.555.3** ขึ้นไป
- Plugin [Theme Manager](https://plugins.jenkins.io/theme-manager/) **369.v7cc1d6d0b_601** ขึ้นไป
- Plugin [Pipeline: Stage View](https://plugins.jenkins.io/pipeline-stage-view/) ถ้าต้องการใช้ Stage View

## ติดตั้ง

### 1. ดาวน์โหลด

โหลดไฟล์ `m3-expressive-theme.hpi` จาก [Release ล่าสุด](https://github.com/guitar-dev-io/jenkins-m3-expressive-theme/releases/latest)

### 2. ลงใน Jenkins

1. ไปที่ **Manage Jenkins → Plugins → Advanced settings**
2. ที่ **Deploy Plugin** เลือกไฟล์ `m3-expressive-theme.hpi` แล้วกด **Deploy**
3. Restart Jenkins ตอนที่ไม่มี build รันอยู่

### 3. เลือกธีม

ไปที่ **Manage Jenkins → Appearance** เลือกธีมสำหรับโหมดสว่างและโหมดมืด แล้วกด **Save**

| ธีม | โทนสี | ชื่อใน JCasC |
|---|---|---|
| M3 Sage Dark | มืด เทาอมเขียว | `m3SageDark` |
| M3 Sage Light | สว่าง เทาอมเขียว | `m3SageLight` |
| M3 Dusk Dark | มืด เทาอมฟ้า | `m3DuskDark` |
| M3 Dusk Light | สว่าง เทาอมฟ้า | `m3DuskLight` |

ถ้าสีไม่เปลี่ยน ให้รีเฟรชด้วย Ctrl+Shift+R (Mac ใช้ Cmd+Shift+R) แล้วดูที่ **ชื่อผู้ใช้ → Appearance** เพราะธีมส่วนตัวจะทับธีมกลาง

ตั้งผ่าน Configuration as Code:

```yaml
appearance:
  themeManager:
    disableUserThemes: false
    theme:
      light: "m3SageLight"
      dark: "m3SageDark"
```

## ข้อควรรู้

- ติดตั้งแล้วผู้ใช้ทุกคนจะเห็นหน้าตาแบบใหม่ ไม่ว่าใช้ธีมไหน ถ้าอยากใช้แค่สี ให้เอาติ๊ก **Use the M3 Expressive layouts** ออกที่ **Manage Jenkins → Appearance**
- Stage ที่รันแบบ parallel จะแสดงเรียงต่อกัน
- ตัวเลขบนหน้าหลักอัปเดตเมื่อรีเฟรชหน้า และนับ job ลึกได้ถึงโฟลเดอร์ย่อย 1 ชั้น
- ทดสอบบน Chrome กับ Jenkins 2.580.3

## ถอนการติดตั้ง

ไปที่ **Manage Jenkins → Plugins → Installed plugins** ถอน **M3 Expressive Theme** แล้ว restart ไม่กระทบ job หรือ build

## Build เอง

ต้องมี Docker

```sh
git clone https://github.com/guitar-dev-io/jenkins-m3-expressive-theme.git
cd jenkins-m3-expressive-theme
docker run --rm -v "$PWD":/src -v m3-theme-m2:/root/.m2 -w /src \
  maven:3-eclipse-temurin-21 mvn clean package -DskipTests
```

ไฟล์ที่ได้คือ `target/m3-expressive-theme.hpi`

## License

[MIT](LICENSE)
