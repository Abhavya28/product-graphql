interface Props {
  params: Promise<{
    id: string;
  }>;
}

const ProductDetail = async ({ params }: Props) => {

  const { id } = await params;

  console.log(id);

  return (
    <div>
      Product ID: {id}
    </div>
  );
};

export default ProductDetail;