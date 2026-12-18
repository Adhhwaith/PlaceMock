const http = require('http');

function request(url, method, data) {
  return new Promise((resolve, reject) => {
    const postData = data ? JSON.stringify(data) : '';
    const u = new URL(url);
    const headers = {};
    if (data) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(postData);
    }
    const req = http.request(
      {
        hostname: u.hostname,
        port: u.port,
        path: u.pathname,
        method: method,
        headers,
      },
      (res) => {
        let raw = '';
        res.on('data', (c) => (raw += c));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(raw) });
          } catch (e) {
            resolve({ status: res.statusCode, raw });
          }
        });
      }
    );
    req.on('error', reject);
    if (data) req.write(postData);
    req.end();
  });
}

async function run() {
  console.log('=== Step 1: Provisioning a test student account ===');
  const uniqueEmail = `test.student.${Date.now()}@placement.edu`;
  const createRes = await request('http://localhost:5000/api/users', 'POST', {
    name: 'Temporary Test Student',
    email: uniqueEmail,
    role: 'STUDENT',
    department: 'MCA Placement Batch',
    rollNumber: 'MCA-TEST-99',
    phone: '+91 9988776655',
  });
  console.log('Create Response Status:', createRes.status, 'Success:', createRes.body?.success);
  console.log('Created User ID:', createRes.body?.user?._id, 'Email:', createRes.body?.user?.email);

  const userId = createRes.body?.user?._id;
  if (!userId) {
    throw new Error('Failed to create test user: ' + JSON.stringify(createRes.body));
  }

  console.log('\n=== Step 2: Verifying user exists in directory ===');
  const getRes = await request('http://localhost:5000/api/users', 'GET');
  const foundBefore = getRes.body?.users?.find((u) => u._id === userId || u.email === uniqueEmail);
  console.log('User found in directory before delete:', !!foundBefore, foundBefore?.name);

  console.log('\n=== Step 3: Placement Officer deletes user (DELETE /api/users/:id) ===');
  const delRes = await request(`http://localhost:5000/api/users/${userId}`, 'DELETE');
  console.log('Delete Response Status:', delRes.status);
  console.log('Delete Response Body:', delRes.body);

  console.log('\n=== Step 4: Verifying user is permanently deleted from database ===');
  const getAfterRes = await request('http://localhost:5000/api/users', 'GET');
  const foundAfter = getAfterRes.body?.users?.find((u) => u._id === userId || u.email === uniqueEmail);
  console.log('User found in directory after delete (should be false):', !!foundAfter);

  if (!foundAfter && delRes.body?.success) {
    console.log('\n>>> SUCCESS: User was permanently removed from MongoDB database and directory! <<<');
  } else {
    console.error('\n>>> FAILED: User was not deleted properly! <<<');
    process.exit(1);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
