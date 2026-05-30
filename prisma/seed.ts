const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient();

async function main() {
  await prisma.restaurantInfo.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name_en: 'Manda Restaurant',
      name_lo: 'ຮ້ານອາຫານ ມານດາ',
      description_en: 'Authentic Local Cuisine',
      description_lo: 'ອາຫານພື້ນເມືອງແທ້',
      address_en: 'Ban Nabong, Thakhek, Khammouane',
      address_lo: 'ບ້ານ ນາບົ່ງ, ທ່າແຂກ, ຄໍາມ່ວນ',
      phone: '+856 20 XX XXX XXX',
      email: 'reservations@mandarestaurant.la',
      logo_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCM72lldrExvIXhCIiDfuLI9524sHN2yd1GZTpibNO-6WnamUtCkR7NSK-VwYfg62p_ImvL3QkjSrbnECf_nsrIXV00HFNbsEdDjI26RMWZ39ljXFQfG490d9fzt4Jx_21FLUqZ4V24_hXhnt_aJtlDGyDW3LGWy6LW_D9OmAQD_CIwR18H6faRJ4Cl5tHvR83pDEV0hj5E_12KO6zdK29gZdx3SvHYT0dW_N_yhwN1QdjVDlHbhL1KxQyEPYm5pigNg1uBqYrp9z6D',
    },
  });

  const images = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBGKI-7tWp72yXAbYXoTmhUxus1F5ANawsrKh7RLgzMFO-rP0bCVdHDafy-AAG6PLd1WuL8zgdsgS63uIE0OK_eB90-JCAk5BlDmHOcSkrjM91X7L4J9V6nfBmVdnuw8k4wiFUhooCRwaUM361H4wSGWToWOYVe-6-3Gr2HsofESSC2jqbu2IR943pxnS-cRffI-os5SasSr19xLeApmg3NCI6jDlocrcTpnbqxwD-0-EyQtDqZKhF53ZMhWelU4Ug3BehQrf4MFcDl',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCPtlfr9HAWtxHoqXcpjA1HcfHfnXSznZzb20VksnI5EzRfCOa08PyicxsvcB-oybRIANjUaFCjetsf7GKZVELrsLYQenbZSv3yK_KVinrh5dJa__WQ4XvLOTs2QBv5-CARwT6kWGV3IFCs58bRMxXKo9hKh-iLObqgW7Js0aljuzFftNDuFEAL1VpwynSvk-jMp6ogqC8P2Z0AVzKCuFzHoRwaYH_Kl-aZN5ZHWDusm0sSjxxMiINZsXeG4J9zEwUyqU4KyGx64REo',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBoX1fCzyVoRvMSTajpoVomQLNRcBTQO7jm0dvgrJeuVQWG0I_PU7ww4OA_Ld_Fom3qU4MnKYRF989lGbZye-OkeIDMqrQO54CcItP7roVyGhbIX0pwqhtB4kYHG59oasxszGMr4IX2Rlqn13T8UyvCqEWCBk41MRRsr5_Sg8vym7TO6s4CrUumKDRdViasV_m6qmE13YoL5DEb4lPJVOmecLPSL-CliL0pUOaaNmaz2mlxFJWhYH-Avm_p9tYlWCRFMDuNc2hjPe40',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC1xhYROc2ygiKGMLjT3ojFv9687H82xrUbF-ti9OYgzXInBOmv4SJjV1RBaZHXtuMEmDEECRqWmb-6jq5ktUusPljQT7-JY_GuwYLPmmWtUjevFrvmFqGRb7zASdSlpFQHBVWbpeoSY0jNZL93BcsGKa-bem6-xi9yGAQuf1Bw55Dx30yg1pggXk82C7bKuNKbIdStB3UmFdbWG_eT1Vd4XrJODBC5gOyZQ16ZOpscyAGhknxCSIMsFdYmglO4hg9MpDwk3-UPvB9s',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDkrWo6adiORmNQHOhoGqlbHK3D3jAaajEbSUx3uPZxIYAlxiP3fwyGV2w5PlJExwYnLcK68zgTheHguvTKQ76AaFRKrwh9FRbWg_OPrn_bPq32_Lu0nAjWoXwVeY-J7HxvHCuXahBRtAegeE5oJperIRs7xezWah-GUCtUKZ6mwUVk1coddp5C5-e23d8Sq_25CLiYMl7dcw6KbZbWeHDbEnwr1CHGS-zUIohKM-4-d8yHkR3cSPprA803q-Jx2uKPeDza93B7M3hY',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDjGGPms2IwoG9deEH5tEwVl2Hp45R3uDTBm5Fk9Fry4bhkQvL7xOcw6J_uRtZPWBPOAXCG9ooV5IyQIzjb90cEz1BceCo0LaZFW75KP-nvNqLTmWXa1WLF112n-KxFuMQwzAR1EYc8q-cB00E5ZoJoVt_e07XmNwmaQfck7vhiXc3u8o08j-DWmPHaCnF_divD5JNDXRbdLwQtyls-u2JNRyxudh67L-VAp7V3_sKuHjFtygdaVdj7FP7HZ5WWFDVRna1CnW9P8OhL'
  ];

  const existingImagesCount = await prisma.galleryImage.count();
  if (existingImagesCount === 0) {
    for (const url of images) {
      await prisma.galleryImage.create({
        data: { url }
      });
    }
  }

  console.log('Seed completed successfully.');
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
